const Payment = require('../models/Payment');
const User = require('../models/User');

exports.createOrder = async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.user.userId;
    const mockOrder = {
      orderId: `ORDER_${Date.now()}`,
      paymentLink: 'https://sandbox.cashfree.com/mockpay?orderId=' + `ORDER_${Date.now()}`
    };
    const pay = new Payment({
      userId,
      provider: 'cashfree',
      providerPaymentId: mockOrder.orderId,
      amount,
      status: 'CREATED'
    });
    await pay.save();
    res.json({ order: mockOrder });
  } catch (err) {
    console.error(err);
    res.status(500).send('Payment error');
  }
};

exports.verifyWebhook = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    const pay = await Payment.findOne({ providerPaymentId: orderId });
    if (!pay) return res.status(404).send('Not found');
    pay.status = status;
    await pay.save();
    if (status === 'PAID') {
      const u = await User.findById(pay.userId);
      u.premium = true;
      await u.save();
    }
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).send('Webhook error');
  }
};
