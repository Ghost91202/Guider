import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CandidatePageWrapper from '../components/CandidatePageWrapper';

// Cache for subscription data
let plansCache = { data: null, timestamp: null };
const CACHE_TTL = 30000; // 30 seconds

function SubscriptionPage() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPlan, setCurrentPlan] = useState({ subscriptionPlan: 'free' });
  const [userRole, setUserRole] = useState('jobseeker');
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    // Support both 'candidate' and 'jobseeker' roles for backward compatibility
    const role = user.role || 'jobseeker';
    setUserRole(role);
    fetchPlans();
    fetchCurrentSubscription();
  }, [token, navigate]);

  const fetchPlans = async () => {
    try {
      // Check cache first
      const now = Date.now();
      if (plansCache.data && plansCache.timestamp && (now - plansCache.timestamp) < CACHE_TTL) {
        setPlans(plansCache.data);
        setLoading(false);
        return;
      }

      const response = await axios.get('http://localhost:5000/api/subscription/plans');
      const plansList = response.data.plans || [];

      // Cache the results
      plansCache = { data: plansList, timestamp: now };
      setPlans(plansList);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching plans:', err);
      setError('Failed to load plans');
      setLoading(false);
    }
  };

  const fetchCurrentSubscription = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/subscription/status', {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Map API response fields to component structure
      const data = response.data || {};
      const subscriptionData = {
        subscriptionPlan: data.plan || data.subscriptionPlan || 'free',
        subscriptionStatus: data.status || data.subscriptionStatus || 'inactive',
        subscriptionExpiry: data.expiryDate || data.subscriptionExpiry
      };
      setCurrentPlan(subscriptionData);
    } catch (error) {
      console.error('Error fetching subscription:', error);
      // Set default free plan on error
      setCurrentPlan({ subscriptionPlan: 'free', subscriptionStatus: 'inactive' });
    }
  };

  const handleCheckout = async (planId) => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/subscription/create-checkout-session',
        { planId, billingCycle: 'monthly' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.url) {
        // External redirect to Stripe - this is an external service URL, not internal navigation
        window.location.href = response.data.url;
      }
    } catch (error) {
      const message = error instanceof axios.AxiosError ? error.response?.data?.message : 'Error creating checkout session';
      alert(message || 'Error creating checkout session');
    }
  };

  const handleUpgrade = async (planId) => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/subscription/upgrade',
        { planId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Set current plan to the subscription data returned
      const subscriptionData = response.data.subscription || response.data;
      const mappedData = {
        subscriptionPlan: subscriptionData.plan || subscriptionData.subscriptionPlan || planId,
        subscriptionStatus: subscriptionData.status || subscriptionData.subscriptionStatus || 'active',
        subscriptionExpiry: subscriptionData.expiryDate || subscriptionData.subscriptionExpiry
      };
      setCurrentPlan(mappedData);
      alert('Subscription upgraded successfully!');
    } catch (error) {
      const message = error instanceof axios.AxiosError ? error.response?.data?.message : 'Error upgrading subscription';
      alert(message || 'Error upgrading subscription');
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Loading plans...</div>;
  }

  const filteredPlans = plans.filter(plan => {
    if (userRole === 'jobseeker') {
      // Job seekers can only see free and pro plans
      return plan.id === 'free' || plan.id === 'pro';
    } else if (userRole === 'recruiter') {
      // Recruiters can see all plans (free, pro, enterprise)
      return true;
    }
    return false;
  });

  return (
    <CandidatePageWrapper pageTitle="Subscription Plans">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Choose Your Plan</h1>
          <p className="text-xl text-slate-600">
            {userRole === 'jobseeker'
              ? 'Unlock premium features to boost your job search'
              : 'Get powerful hiring tools to find the perfect candidates'}
          </p>
        </div>

        {/* Current Plan Badge */}
        {currentPlan?.subscriptionPlan && currentPlan.subscriptionPlan !== 'free' && (
          <div className="mb-8 p-4 bg-cyan-100 border border-cyan-300 rounded-lg">
            <p className="text-cyan-800">
              <strong>Current Plan:</strong> {(currentPlan.subscriptionPlan || 'free').charAt(0).toUpperCase() + (currentPlan.subscriptionPlan || 'free').slice(1)}
              {currentPlan.subscriptionExpiry && (
                <> - Expires on {new Date(currentPlan.subscriptionExpiry).toLocaleDateString()}</>
              )}
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-100 border border-red-300 rounded-lg text-red-800">
            {error}
          </div>
        )}

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlans.map((plan) => {
            const isCurrentPlan = currentPlan?.subscriptionPlan === plan.id;
            const features =
              userRole === 'candidate' ? plan.candidateFeatures : plan.recruiterFeatures;

            return (
              <div
                key={plan.id}
                className={`rounded-lg overflow-hidden shadow-lg transition transform hover:scale-105 ${
                  isCurrentPlan ? 'ring-2 ring-blue-500 bg-cyan-50' : 'bg-white'
                }`}
              >
                {/* Plan Header */}
                <div className="p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                  <h2 className="text-2xl font-bold">{plan.name}</h2>
                  <p className="text-cyan-100 text-sm mt-1">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="p-6 border-b">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-900">
                      ${(plan.price / 100).toFixed(2)}
                    </span>
                    {plan.billingCycle && <span className="text-slate-600">/{plan.billingCycle}</span>}
                  </div>
                  {plan.price === 0 && <p className="text-slate-600 text-sm mt-2">Always free</p>}
                </div>

                {/* Features */}
                <div className="p-6">
                  <ul className="space-y-3">
                    {features && features.length > 0 ? (
                      features.slice(0, 8).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-green-500 font-bold flex-shrink-0">✓</span>
                          <span className="text-slate-700 text-sm">{feature.replace(/_/g, ' ')}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-500 text-sm">No features</li>
                    )}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="p-6 border-t">
                  {isCurrentPlan ? (
                    <button
                      disabled
                      className="w-full px-4 py-3 bg-slate-300 text-slate-700 font-semibold rounded-lg cursor-not-allowed"
                    >
                      Current Plan
                    </button>
                  ) : plan.price === 0 ? (
                    <button
                      onClick={() => navigate('/')}
                      className="w-full px-4 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-lg transition"
                    >
                      Get Started
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        currentPlan?.subscriptionPlan !== 'free'
                          ? handleUpgrade(plan.id)
                          : handleCheckout(plan.id)
                      }
                      className="w-full px-4 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition"
                    >
                      {currentPlan?.subscriptionPlan !== 'free' ? 'Upgrade Now' : 'Subscribe Now'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="mt-16 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-lg">
              <h3 className="font-semibold text-slate-900">Can I cancel anytime?</h3>
              <p className="text-slate-600 text-sm mt-2">
                Yes, you can cancel your subscription at any time. Your access continues until the end of the billing period.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <h3 className="font-semibold text-slate-900">Do you offer refunds?</h3>
              <p className="text-slate-600 text-sm mt-2">
                We offer a 7-day money-back guarantee for all new subscriptions. Contact support for refund requests.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <h3 className="font-semibold text-slate-900">Can I upgrade or downgrade?</h3>
              <p className="text-slate-600 text-sm mt-2">
                Yes, you can upgrade or downgrade your plan anytime. Changes take effect immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </CandidatePageWrapper>
  );
}

export default SubscriptionPage;
