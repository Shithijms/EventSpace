const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { SNSClient, PublishCommand } = require('@aws-sdk/client-sns');

const sns = new SNSClient({ region: 'ap-south-1' });
const SNS_TOPIC_ARN = process.env.SNS_TOPIC_ARN;
exports.registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (!event.isActive) return res.status(400).json({ message: 'Event is no longer active' });
    if (event.registeredCount >= event.totalSeats) {
      return res.status(400).json({ message: 'Event is fully booked' });
    }

    const { name, email, rollNo, phone } = req.body;

    // Save registration
    const registration = await Registration.create({
      event: event._id,
      name, email, rollNo, phone
    });

    // Increment seat count
    await Event.findByIdAndUpdate(event._id, { $inc: { registeredCount: 1 } });

    // 📧 Publish to SNS → triggers Lambda → sends email
    try {
      await sns.send(new PublishCommand({
        TopicArn: SNS_TOPIC_ARN,
        Message: JSON.stringify({
          studentName: name,
          studentEmail: email,
          rollNo: rollNo,
          eventTitle: event.title,
          eventDate: event.date,
          eventVenue: event.venue,
        }),
        Subject: 'New Event Registration',
      }));
      console.log(`SNS notification sent for ${email}`);
    } catch (snsErr) {
      // Don't fail registration if SNS fails
      console.error('SNS publish failed:', snsErr.message);
    }

    res.status(201).json({ message: 'Registration successful', registration });

  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'You are already registered for this event' });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};