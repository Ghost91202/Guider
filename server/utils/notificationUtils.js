const CandidateNotification = require('../models/CandidateNotification');

/**
 * Notification types and their priorities
 */
const NOTIFICATION_TYPES = {
  profile_view: { priority: 'high', autoRead: false },
  job_recommendation: { priority: 'medium', autoRead: false },
  job_invitation: { priority: 'high', autoRead: false },
  recruiter_message: { priority: 'high', autoRead: false },
  application_status: { priority: 'medium', autoRead: false },
  interview_scheduled: { priority: 'high', autoRead: false },
  offer_received: { priority: 'high', autoRead: false },
  boost_activation: { priority: 'medium', autoRead: false },
  subscription_expiring: { priority: 'high', autoRead: false },
  new_match: { priority: 'medium', autoRead: false }
};

/**
 * Create a notification for a candidate
 */
const createNotification = async (candidateId, notificationType, data) => {
  try {
    if (!NOTIFICATION_TYPES[notificationType]) {
      console.warn(`Unknown notification type: ${notificationType}`);
      return null;
    }

    const notificationConfig = NOTIFICATION_TYPES[notificationType];
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30); // Expire after 30 days

    const notification = await CandidateNotification.create({
      candidateId,
      type: notificationType,
      title: data.title,
      message: data.message,
      relatedJobId: data.jobId || undefined,
      relatedApplicationId: data.applicationId || undefined,
      relatedRecruiterId: data.recruiterId || undefined,
      actionUrl: data.actionUrl || undefined,
      priority: notificationConfig.priority,
      createdAt: new Date(),
      expiresAt
    });

    return notification;
  } catch (err) {
    console.error('Error creating notification:', err);
    throw err;
  }
};

/**
 * Get unread notifications for a candidate
 */
const getUnreadNotifications = async (candidateId, limit = 20) => {
  try {
    const notifications = await CandidateNotification.find({
      candidateId,
      isRead: false,
      expiresAt: { $gt: new Date() }
    })
      .sort({ createdAt: -1 })
      .limit(limit);

    return notifications;
  } catch (err) {
    console.error('Error fetching unread notifications:', err);
    throw err;
  }
};

/**
 * Get all notifications for a candidate
 */
const getNotifications = async (candidateId, page = 1, limit = 20) => {
  try {
    const skip = (page - 1) * limit;

    const notifications = await CandidateNotification.find({
      candidateId,
      expiresAt: { $gt: new Date() }
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await CandidateNotification.countDocuments({
      candidateId,
      expiresAt: { $gt: new Date() }
    });

    const unreadCount = await CandidateNotification.countDocuments({
      candidateId,
      isRead: false,
      expiresAt: { $gt: new Date() }
    });

    return {
      notifications,
      unreadCount,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    };
  } catch (err) {
    console.error('Error fetching notifications:', err);
    throw err;
  }
};

/**
 * Mark notification as read
 */
const markAsRead = async (notificationId) => {
  try {
    const notification = await CandidateNotification.findByIdAndUpdate(
      notificationId,
      {
        isRead: true,
        readAt: new Date()
      },
      { new: true }
    );
    return notification;
  } catch (err) {
    console.error('Error marking notification as read:', err);
    throw err;
  }
};

/**
 * Mark multiple notifications as read
 */
const markMultipleAsRead = async (notificationIds) => {
  try {
    const result = await CandidateNotification.updateMany(
      { _id: { $in: notificationIds } },
      {
        isRead: true,
        readAt: new Date()
      }
    );
    return result;
  } catch (err) {
    console.error('Error marking notifications as read:', err);
    throw err;
  }
};

/**
 * Delete notification
 */
const deleteNotification = async (notificationId) => {
  try {
    await CandidateNotification.findByIdAndDelete(notificationId);
    return true;
  } catch (err) {
    console.error('Error deleting notification:', err);
    throw err;
  }
};

/**
 * Send profile view notification to candidate
 */
const notifyProfileView = async (candidateId, recruiterName, recruiterCompany, recruiterId) => {
  return createNotification(candidateId, 'profile_view', {
    title: 'Your profile was viewed',
    message: `${recruiterName} from ${recruiterCompany} viewed your profile`,
    recruiterId,
    actionUrl: `/recruiter/${recruiterId}`
  });
};

/**
 * Send job invitation notification
 */
const notifyJobInvitation = async (candidateId, recruiterName, jobTitle, jobId, recruiterId) => {
  return createNotification(candidateId, 'job_invitation', {
    title: `Invitation to apply for ${jobTitle}`,
    message: `${recruiterName} invited you to apply for "${jobTitle}"`,
    jobId,
    recruiterId,
    actionUrl: `/jobs/${jobId}`
  });
};

/**
 * Send recruiter message notification
 */
const notifyRecruiterMessage = async (candidateId, recruiterName, message, recruiterId) => {
  return createNotification(candidateId, 'recruiter_message', {
    title: `Message from ${recruiterName}`,
    message: message.substring(0, 100),
    recruiterId,
    actionUrl: '/messages'
  });
};

/**
 * Send job recommendation notification
 */
const notifyJobRecommendation = async (candidateId, jobTitle, jobId, matchScore) => {
  return createNotification(candidateId, 'job_recommendation', {
    title: 'New job recommendation',
    message: `We found a job matching your profile: "${jobTitle}" (${matchScore}% match)`,
    jobId,
    actionUrl: `/jobs/${jobId}`
  });
};

/**
 * Send application status notification
 */
const notifyApplicationStatus = async (candidateId, jobTitle, status) => {
  const statusMessages = {
    applied: 'Your application has been submitted',
    shortlisted: 'Congratulations! You have been shortlisted',
    rejected: 'Your application was not selected for this position',
    interview: 'You have been invited for an interview'
  };

  return createNotification(candidateId, 'application_status', {
    title: `Application Status Update`,
    message: statusMessages[status] || `Your application status for "${jobTitle}" has been updated`,
    actionUrl: '/applications'
  });
};

/**
 * Send subscription expiry warning
 */
const notifySubscriptionExpiring = async (candidateId, expiryDate) => {
  const daysUntilExpiry = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
  return createNotification(candidateId, 'subscription_expiring', {
    title: 'Your subscription is expiring',
    message: `Your premium subscription expires in ${daysUntilExpiry} days. Renew now to keep using premium features.`,
    actionUrl: '/subscription'
  });
};

module.exports = {
  NOTIFICATION_TYPES,
  createNotification,
  getUnreadNotifications,
  getNotifications,
  markAsRead,
  markMultipleAsRead,
  deleteNotification,
  notifyProfileView,
  notifyJobInvitation,
  notifyRecruiterMessage,
  notifyJobRecommendation,
  notifyApplicationStatus,
  notifySubscriptionExpiring
};
