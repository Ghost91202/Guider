const express = require('express');
// Initialize Stripe only if secret key is provided
let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
}

const User = require('../models/User');
const { verifyToken } = require('../middleware/auth');
const { getPlanConfig, getSubscriptionSummary, calculateExpiryDate, isSubscriptionValid } = require('../utils/subscriptionUtils');

const router = express.Router();

// Get available plans
router.get('/plans', async (req, res) => {
  try {
    const plans = [
      {
        id: 'free',
        name: 'Free',
        price: 0,
        currency: 'USD',
        billingCycle: null,
        description: 'Get started with basic features',
        candidateFeatures: ['Basic job search', 'Limited applications (10/month)', 'Save jobs'],
        recruiterFeatures: ['Limited job postings (3/month)', 'View applications']
      },
      {
        id: 'pro',
        name: 'Pro',
        price: 2999,
        currency: 'USD',
        billingCycle: 'monthly',
        description: 'Unlock premium features for candidates and recruiters',
        candidateFeatures: [
          'Unlimited applications',
          'Profile boost & featured badge',
          'See who viewed your profile',
          'Priority applications',
          'AI job recommendations',
          'Resume analysis',
          'Salary insights',
          'Direct recruiter messaging'
        ],
        recruiterFeatures: [
          'Unlimited job postings',
          'Advanced candidate search',
          'Access candidate contact info',
          'Invite candidates',
          'AI candidate matching',
          'Featured job listings',
          'Basic analytics'
        ]
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 9999,
        currency: 'USD',
        billingCycle: 'monthly',
        description: 'Complete hiring suite with advanced tools and support',
        candidateFeatures: [], // Not available for candidates
        recruiterFeatures: [
          'Unlimited job postings',
          'Advanced candidate search',
          'Access candidate contact info',
          'Bulk candidate invites',
          'AI candidate matching',
          'Featured job listings',
          'Advanced analytics & insights',
          'Company branding & customization',
          'Hiring pipeline management',
          'Dedicated support'
        ]
      }
    ];

    res.json({ plans });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching plans', error: err.message });
  }
});

// Get subscription status
// Get subscription status (accessible to both jobseeker and recruiter)
router.get('/status', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // All authenticated users (jobseeker and recruiter) can view their subscription status
    const summary = await getSubscriptionSummary(req.userId);
    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching subscription status', error: err.message });
  }
});

// Create Stripe checkout session
router.post('/create-checkout-session', verifyToken, async (req, res) => {
  try {
    const { planId, billingCycle = 'monthly' } = req.body;
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!planId || !['pro', 'enterprise'].includes(planId)) {
      return res.status(400).json({ message: 'Invalid plan' });
    }

    // Authorization: Enterprise plan only for recruiters
    if (planId === 'enterprise' && user.role !== 'recruiter') {
      return res.status(403).json({
        message: 'Enterprise plan is only available for recruiters',
        allowedPlans: ['free', 'pro']
      });
    }

    if (!stripe || !process.env.STRIPE_SECRET_KEY) {
      return res.status(503).json({
        message: 'Payment processing is currently unavailable. Please try again later or contact support.',
        code: 'STRIPE_NOT_CONFIGURED'
      });
    }

    const config = getPlanConfig(planId);

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: 'usd',
            product_data: {
              name: config.name,
              description: `${config.name} plan subscription`
            },
            unit_amount: config.price
          },
          quantity: 1
        }],
        mode: 'payment',
        success_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/subscription/cancel`,
        customer_email: user.email,
        metadata: {
          userId: user._id.toString(),
          planId,
          billingCycle
        }
      });

      res.json({ url: session.url, sessionId: session.id });
    } catch (stripeErr) {
      console.error('Stripe error:', stripeErr);
      res.status(500).json({
        message: 'Payment processing error: ' + (stripeErr.message || 'Unknown error'),
        details: stripeErr.message
      });
    }
  } catch (err) {
    console.error('Checkout session error:', err);
    res.status(500).json({
      message: 'Error creating checkout session',
      details: err.message
    });
  }
});

// Upgrade subscription
router.post('/upgrade', verifyToken, async (req, res) => {
  try {
    const { planId } = req.body;
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Authorization: Enterprise plan only for recruiters
    if (planId === 'enterprise' && user.role !== 'recruiter') {
      return res.status(403).json({
        message: 'Enterprise plan is only available for recruiters',
        allowedPlans: ['free', 'pro']
      });
    }

    if (!['pro', 'enterprise'].includes(planId)) {
      return res.status(400).json({ message: 'Invalid plan for upgrade' });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      {
        subscriptionPlan: planId,
        subscriptionStatus: 'active',
        subscriptionExpiry: calculateExpiryDate('monthly'),
        updatedAt: new Date()
      },
      { new: true }
    );

    const summary = await getSubscriptionSummary(req.userId);
    res.json({
      message: 'Subscription upgraded successfully',
      subscription: summary
    });
  } catch (err) {
    res.status(500).json({ message: 'Error upgrading subscription', error: err.message });
  }
});

// Cancel subscription
router.post('/cancel', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      {
        subscriptionPlan: 'free',
        subscriptionStatus: 'cancelled',
        subscriptionExpiry: null,
        updatedAt: new Date()
      },
      { new: true }
    );

    res.json({
      message: 'Subscription cancelled successfully',
      plan: updatedUser.subscriptionPlan
    });
  } catch (err) {
    res.status(500).json({ message: 'Error cancelling subscription', error: err.message });
  }
});

// Webhook to handle Stripe events (subscription activation)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    return res.status(400).json({ message: 'Webhook not configured' });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers['stripe-signature'],
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const userId = session.metadata.userId;
    const planId = session.metadata.planId;

    try {
      await User.findByIdAndUpdate(userId, {
        subscriptionPlan: planId,
        subscriptionStatus: 'active',
        subscriptionExpiry: calculateExpiryDate('monthly'),
        updatedAt: new Date()
      });

      console.log(`Subscription activated for user ${userId}, plan ${planId}`);
    } catch (err) {
      console.error('Error updating subscription:', err);
    }
  }

  res.json({ received: true });
});

module.exports = router;
