const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');
const session = require('express-session');
const nodemailer = require('nodemailer');
const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

// Session Setup
app.use(
  session({
    secret: 'your-secret-key', // Use a strong secret key
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // Set to true if using HTTPS
  })
);

// MongoDB Connection
const mongoURI = 'mongodb+srv://sahilyadav23july2004:Sahil%40123@cluster0.ue7wr.mongodb.net/Db';
mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

  // Use express.json() to parse JSON data
app.use(express.json());

// Schema definition
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
});
const Contact = mongoose.model('Contact', contactSchema);

// Setup Nodemailer transport
const transporter = nodemailer.createTransport({
  service: 'gmail', // Use the email service of your choice
  auth: {
    user: 'sahilyadav23july2004@gmail.com', // Your email address
    pass: 'ygqm wgpz neme nabc', // Use App Password for security
  },
});

// Route to handle contact form submission
app.post('/submit-contact', async (req, res) => {
  const { name, email, message } = req.body;

  // Log the request body for debugging
  console.log(req.body);

  try {
    // Validation: Ensure all fields are provided
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required.',
      });
    }

// Save contact data to MongoDB
const newContact = new Contact({ name, email, message });
await newContact.save();

// Mail options for sending email to the support team
const adminMailOptions = {
  from: 'sahilyadv23july2004@gmail.com', // Sender address
  to: 'arvind5july1982@gmail.com', // Admin or support team email address
  subject: 'New Query from AgroTech User',
  html: `
    <div style="margin: 0; padding: 0; font-family: 'Arial', sans-serif; color: #333; background: #f4f4f9; width: 100%; text-align: center;">
      <!-- Outer Container -->
      <div style="max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 12px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); overflow: hidden; width: 100%;">
        <!-- Header Section -->
        <div style="background: #27ae60; padding: 20px; text-align: center; color: #ffffff;">
          <h1 style="font-size: 22px; margin: 0;">New Support Request</h1>
          <p style="margin: 5px 0; font-size: 14px;">Received from AgroTech Contact Form</p>
        </div>

        <!-- User Details Section -->
        <div style="padding: 20px; text-align: left;">
          <h2 style="font-size: 18px; color: #2c3e50; margin-bottom: 10px;">Customer Details</h2>
          <table style="width: 100%; font-size: 14px; color: #555; line-height: 1.6; margin-bottom: 20px; border-spacing: 0;">
            <tr>
              <td style="padding: 10px; background: #f9fafc; font-weight: bold; border-radius: 8px;">Name:</td>
              <td style="padding: 10px; background: #f9fafc; border-radius: 8px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; background: #f9fafc; font-weight: bold; border-radius: 8px;">Email:</td>
              <td style="padding: 10px; background: #f9fafc; border-radius: 8px;">${email}</td>
            </tr>
          </table>

          <h2 style="font-size: 18px; color: #2c3e50; margin-bottom: 10px;">Message</h2>
          <div style="padding: 15px; background: #f9fafc; border-radius: 8px; font-size: 14px; color: #555; line-height: 1.8;">
            ${message}
          </div>
        </div>

        <!-- Support Team Instructions -->
        <div style="padding: 20px; background: #ffffff; text-align: center; color: #333;">
          <p style="font-size: 14px; line-height: 1.6; margin-bottom: 20px;">
            Please review the customer's query and respond as soon as possible. For any further clarification, contact the customer directly at the email provided above.
          </p>
          <a href="mailto:${email}" style="display: inline-block; background: #27ae60; color: #ffffff; text-decoration: none; padding: 10px 20px; font-size: 14px; font-weight: bold; border-radius: 6px; box-shadow: 0 3px 8px rgba(0, 0, 0, 0.2); transition: all 0.3s;">
            Reply to Customer
          </a>
        </div>

        <!-- Footer Section -->
        <div style="background: #333; color: #ffffff; padding: 15px; text-align: center; font-size: 12px;">
          <p style="margin: 0;">This email was generated automatically from AgroTech's Contact Form.</p>
          <p style="margin: 5px 0;">For assistance, contact support@agrotech.com</p>
        </div>
      </div>

      <!-- Responsive CSS -->
      <style>
        @media only screen and (max-width: 600px) {
          table {
            font-size: 13px;
          }
          td {
            padding: 8px;
          }
          h1, h2 {
            font-size: 16px;
          }
          p {
            font-size: 12px;
          }
          a {
            padding: 8px 16px;
            font-size: 12px;
          }
        }
      </style>
    </div>
  `,
};

// Mail options for sending confirmation email to the user
const userMailOptions = {
  from: 'sahilyadv23july2004@gmail.com', // Sender address
  to: email, // Recipient is the user's email address
  subject: 'Thank you for contacting AgroTech',
  html: `
    <div style="margin: 0; padding: 0; font-family: 'Arial', sans-serif; color: #333; background: #f4f4f9; width: 100%; text-align: center;">
      <!-- Outer Container -->
      <div style="max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 12px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); overflow: hidden; width: 100%;">
        
        <!-- Header Section -->
        <div style="background: #27ae60; padding: 20px; text-align: center; color: #ffffff;">
          <h1 style="font-size: 22px; margin: 0;">Thank You for Your Query</h1>
          <p style="margin: 5px 0; font-size: 14px;">We have received your message and will get back to you soon.</p>
        </div>

        <!-- User Details Section -->
        <div style="padding: 20px; text-align: left;">
          <h2 style="font-size: 18px; color: #2c3e50; margin-bottom: 10px;">Your Message Details</h2>
          <table style="width: 100%; font-size: 14px; color: #555; line-height: 1.6; margin-bottom: 20px; border-spacing: 0;">
            <tr>
              <td style="padding: 10px; background: #f9fafc; font-weight: bold; border-radius: 8px;">Name:</td>
              <td style="padding: 10px; background: #f9fafc; border-radius: 8px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; background: #f9fafc; font-weight: bold; border-radius: 8px;">Email:</td>
              <td style="padding: 10px; background: #f9fafc; border-radius: 8px;">${email}</td>
            </tr>
          </table>

          <h2 style="font-size: 18px; color: #2c3e50; margin-bottom: 10px;">Your Message</h2>
          <div style="padding: 15px; background: #f9fafc; border-radius: 8px; font-size: 14px; color: #555; line-height: 1.8;">
            ${message}
          </div>
        </div>

        <!-- Footer Section -->
        <div style="background: #333; color: #ffffff; padding: 15px; text-align: center; font-size: 12px;">
          <p style="margin: 0;">This email was generated automatically from AgroTech's Contact Form.</p>
          <p style="margin: 5px 0;">For assistance, contact support@agrotech.com</p>
        </div>
      </div>

      <!-- Responsive CSS -->
      <style>
        @media only screen and (max-width: 600px) {
          table {
            font-size: 13px;
          }
          td {
            padding: 8px;
          }
          h1, h2 {
            font-size: 16px;
          }
          p {
            font-size: 12px;
          }
        }
      </style>
    </div>
  `,
};

// Send email to admin/support team
transporter.sendMail(adminMailOptions, (error, info) => {
  if (error) {
    console.error('Error sending email to admin:', error);
    return res.status(500).json({ success: false, message: 'Error sending email to admin' });
  }

  // Send email to the user
  transporter.sendMail(userMailOptions, (error, info) => {
    if (error) {
      console.error('Error sending confirmation email:', error);
      return res.status(500).json({ success: false, message: 'Error sending confirmation email' });
    }

    res.status(200).json({ success: true, message: 'Message sent and saved successfully' });
  });
});

} catch (err) {
console.error('Error:', err);
res.status(500).json({ success: false, message: 'Something went wrong' });
}
});

// User Schema and Model
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/.+@.+\..+/, 'Please enter a valid email address'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
  },
});

const User = mongoose.model('User', userSchema);

// Serve Static Files (home.html, about.html, testimonial.html)
app.use(express.static(path.join(__dirname, 'public')));

// Route to Serve Home Page
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'home.html'));
});

// Route to Serve About Page
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// Route to Serve Testimonial Page
app.get('/testimonial', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'testimonial.html'));
});

// Middleware to Check if the User is Logged In
function isAuthenticated(req, res, next) {
  if (req.session.user) {
    return next(); // User is authenticated, proceed
  }
  res.redirect('/'); // Redirect to home page if not logged in
}

// Protected Route (Accessible only after login)
app.get('/index', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // Hash the password before saving the user
    const hashedPassword = await bcrypt.hash(password, 10); // 10 is the saltRounds

    // Create and save new user
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    // Prepare the email content (HTML email)
    const mailOptions = {
      from: 'sagaryadav23july20004@gmail.com', // Your email address (sender)
      to: email, // This is the dynamic email provided by the user
      subject: 'Welcome to AgroTech!',
      html: `
       <div style="margin: 0; padding: 0; font-family: 'Poppins', Arial, sans-serif; color: #333; background: #f4f4f9; width: 100%; text-align: center;">
  <!-- Outer Container -->
  <div style="max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 16px; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15); overflow: hidden; width: 100%;">
    
    <!-- Header Section -->
    <div style="background: linear-gradient(45deg, #27ae60, #2c3e50); padding: 30px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;">
      <img src="https://i.pinimg.com/736x/fe/98/98/fe98986029767e32aceafc9e37c220eb.jpg" alt="AgroTech Logo" style="width: 70px; height: auto; margin-bottom: 10px; border-radius: 50%; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
      <div style="text-align: left; margin-left: 15px; flex: 1; min-width: 200px;">
        <h1 style="color: #ffffff; font-size: 24px; margin: 0; font-weight: bold;">AgroTech</h1>
        <p style="color: #ecf0f1; font-size: 14px; margin: 5px 0 0;">Empowering Agriculture Through Technology</p>
      </div>
    </div>

    <!-- Welcome Message Section -->
    <div style="padding: 25px; text-align: center; background: #f9fafc;">
      <h2 style="font-size: 22px; color: #2c3e50; margin: 0;">Welcome to AgroTech!</h2>
      <p style="color: #555; font-size: 16px; line-height: 1.8; margin: 15px 0;">
        Dear <strong>User</strong>,
      </p>
      <p style="color: #555; font-size: 16px; line-height: 1.8; margin: 15px 0;">
        Thank you for joining AgroTech, your trusted partner in agricultural innovation. We're thrilled to have you onboard as we shape the future of sustainable farming.
      </p>
      <div style="background: #27ae60; color: #ffffff; font-size: 14px; padding: 10px 15px; border-radius: 10px; display: inline-block; font-weight: bold; margin-top: 20px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);">
        Together, We Are Building The Future Of Farming.
      </div>
    </div>

    <!-- Credentials Section -->
    <div style="padding: 25px; background: #ffffff; text-align: center;">
      <h3 style="font-size: 20px; color: #27ae60; margin-bottom: 20px;">Your Login Details</h3>
      <table style="width: 100%; font-size: 16px; color: #555; line-height: 1.6; margin-bottom: 20px;">
        <tr>
          <td style="padding: 10px; background: #f9fafc; border-radius: 8px; font-weight: bold;">Email:</td>
          <td style="padding: 10px; background: #f9fafc; border-radius: 8px;">${email}</td>
        </tr>
        <tr>
          <td style="padding: 10px; background: #f9fafc; border-radius: 8px; font-weight: bold;">Password:</td>
          <td style="padding: 10px; background: #f9fafc; border-radius: 8px;">${password}</td>
        </tr>
      </table>
      <p style="font-size: 14px; color: #888; margin: 0; line-height: 1.5;">Tip: Change your password after your first login for added security.</p>
    </div>

    <!-- Call to Action Section -->
    <div style="padding: 25px; background: linear-gradient(45deg, #27ae60, #2c3e50); text-align: center; color: #ffffff;">
      <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
        Ready to explore? Discover the tools and insights that empower modern agriculture.
      </p>
      <a href="#" style="display: inline-block; background: #ffffff; color: #27ae60; text-decoration: none; padding: 12px 30px; font-size: 16px; font-weight: bold; border-radius: 8px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15); transition: all 0.3s;">
        Visit Our Platform
      </a>
    </div>

    <!-- Footer Section -->
    <div style="background: #2c3e50; color: #ffffff; padding: 20px; text-align: center; font-size: 14px;">
      <p style="margin: 0;">Thank you for choosing AgroTech!</p>
      <p style="margin: 5px 0;"><strong>The AgroTech Team</strong></p>
      <p style="margin: 15px 0; font-size: 12px;">2025 AgroTech. All rights reserved.</p>
      <p style="margin-top: 10px;">
        <a href="https://facebook.com" style="color: #3498db; text-decoration: none; margin-right: 10px;">Facebook</a> |
        <a href="https://twitter.com" style="color: #3498db; text-decoration: none; margin-left: 10px;">Twitter</a>
      </p>
    </div>
  </div>

  <!-- Responsive CSS -->
  <style>
    @media only screen and (max-width: 600px) {
      table {
        font-size: 14px;
      }
      td {
        padding: 8px;
      }
      h1, h2, h3 {
        font-size: 20px;
      }
      p {
        font-size: 14px;
      }
    }
  </style>
</div>
      `
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    // Respond to the client
    res.status(201).json({ message: 'User created successfully and email sent with password.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create user', error: 'Internal server error' });
  }
});


// Login Route
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Set session data
    req.session.user = { id: user._id, email: user.email };
    
    // Respond with success and redirect to index.html
    res.status(200).json({
      message: 'Login successful',
      redirectUrl: '/index', // Redirect to the protected index page
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: 'Internal server error' });
  }
});

  // Logout Route
app.post('/logout', (req, res) => {
  if (!req.session) {
    return res.status(400).json({ message: 'No active session found' });
  }

  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).json({ message: 'Could not log out' });
    }

    // Clear the session cookie
    res.clearCookie('connect.sid', { path: '/' }); // Adjust the cookie name if it's different
    res.status(200).json({ message: 'Logged out successfully' });
  });
});

// Create a Schema for Profile
const profileSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },
  birthDate: { type: Date, required: true },
  gender: { type: String, required: true },
  address: {
    street1: { type: String, required: true },
    street2: { type: String, required: true },
    country: { type: String, required: true },
    city: { type: String, required: true },
    region: { type: String, required: true },
    postalCode: { type: String, required: true }
  }
});

// Create a Profile model
const Profile = mongoose.model('Profile', profileSchema);
// Define the route to handle POST request
app.post('/submit-profile', async (req, res) => {
  const { fullName, email, phoneNumber, birthDate, gender, address } = req.body;

  // Validate the required fields
  if (!fullName || !email || !phoneNumber || !birthDate || !gender || !address) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    // Create a new Profile document and save it to the database
    const newProfile = new Profile({
      fullName,
      email,
      phoneNumber,
      birthDate,
      gender,
      address
    });

    await newProfile.save();  // Save profile to MongoDB

    res.status(200).json({ message: 'Profile saved successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Error saving profile.', error: error.message });
  }
});

// Define the route to handle GET request (fetch profile data)
app.get('/get-profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Find the profile by userId (you can adjust this to match your database structure)
    const profile = await Profile.findById(userId);

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found.' });
    }

    // Send profile data as response
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile.', error: error.message });
  }
});

// Start the Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
