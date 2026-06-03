const nodemailer = require('nodemailer');
const env = require('../config/env');

const transporter = nodemailer.createTransport({
  host: env.mail.host,
  port: env.mail.port,
  secure: false,
  auth: {
    user: env.mail.user,
    pass: env.mail.pass,
  },
});

const sendInvoiceEmail = async (to, subject, text, attachmentPath) => {
  if (!env.mail.user || !env.mail.pass) {
    console.warn('Email no configurado. Saltando envío de correo.');
    return false;
  }

  try {
    await transporter.sendMail({
      from: `"Tienda Deportiva" <${env.mail.user}>`,
      to,
      subject,
      text,
      attachments: attachmentPath
        ? [{ filename: 'factura.pdf', path: attachmentPath }]
        : [],
    });
    return true;
  } catch (error) {
    console.error('Error enviando correo:', error.message);
    return false;
  }
};

const sendEmail = async (to, subject, text) => {
  if (!env.mail.user || !env.mail.pass) {
    console.warn('Email no configurado. Saltando envío de correo.');
    return false;
  }

  try {
    await transporter.sendMail({
      from: `"Tienda Deportiva" <${env.mail.user}>`,
      to,
      subject,
      text,
    });
    return true;
  } catch (error) {
    console.error('Error enviando correo:', error.message);
    return false;
  }
};

module.exports = { sendInvoiceEmail, sendEmail };
