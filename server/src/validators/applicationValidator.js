
const allowedStatuses = ['Applied', 'Interview', 'Offered', 'Rejected'];

const validateApplication = (req, res, next) => {
  const { companyName, jobTitle, applicationDate, status } = req.body;
  const isUpdate = req.method === 'PUT';
  const errors = [];

  if (
    (!isUpdate || companyName !== undefined) &&
    (typeof companyName !== 'string' || !companyName.trim())
  ) {
    errors.push('Company name is required');
  }

  if (
    (!isUpdate || jobTitle !== undefined) &&
    (typeof jobTitle !== 'string' || !jobTitle.trim())
  ) {
    errors.push('Job title is required');
  }

  if (
    (!isUpdate || applicationDate !== undefined) &&
    (!applicationDate || Number.isNaN(Date.parse(applicationDate)))
  ) {
    errors.push('A valid application date is required');
  }

  if (status !== undefined && !allowedStatuses.includes(status)) {
    errors.push('Invalid application status');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }

  next();
};

module.exports = validateApplication;
