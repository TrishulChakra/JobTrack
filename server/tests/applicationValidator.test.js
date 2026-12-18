
const express = require('express');
const request = require('supertest');
const validateApplication = require('../src/validators/applicationValidator');

const app = express();

app.use(express.json());

app.post('/applications', validateApplication, (req, res) => {
  res.status(201).json({ success: true });
});

app.put('/applications/:id', validateApplication, (req, res) => {
  res.status(200).json({ success: true });
});

describe('Application validation', () => {
  test('should reject an application with missing required fields', async () => {
    const response = await request(app)
      .post('/applications')
      .send({
        companyName: '',
        jobTitle: '',
        applicationDate: '',
        status: 'Applied',
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.errors).toHaveLength(3);
  });

  test('should allow a partial update with only status', async () => {
    const response = await request(app)
      .put('/applications/123')
      .send({ status: 'Offered' });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test('should reject an invalid application status', async () => {
    const response = await request(app)
      .put('/applications/123')
      .send({ status: 'Pending' });

    expect(response.status).toBe(400);
    expect(response.body.errors).toContain('Invalid application status');
  });
});
