const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db.js");
const app = express();
const port = 3000;
const { promisify } = require("util");
const dbQuery = promisify(db.query).bind(db);
// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Serve static files like CSS and JS
app.use(express.static('public'));

// Updated User Registration Code
app.post("/register", async (req, res) => {
  try {
    // Extracting request body
    const {
      firstName,
      lastName,
      birthday,
      phoneNumber,
      city,
      email,
      password,
    } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Check if the email already exists in the database
    const checkEmailQuery = "SELECT * FROM user WHERE email = ?";
    const [emailResults] = await db.promise().query(checkEmailQuery, [email]);
    if (emailResults.length > 0) {
      return res.status(400).json({ message: "Email already exists!" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate a verification token
    const verificationToken = crypto.randomBytes(32).toString("hex");

    // Insert the new user into the database
    const insertQuery = `
      INSERT INTO user
      (firstName, lastName, birthday, phoneNumber, city, email, password, isVerified, isAdmin, verificationToken)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    await db
      .promise()
      .query(insertQuery, [
        firstName,
        lastName,
        birthday,
        phoneNumber,
        city,
        email,
        hashedPassword,
        0, // isVerified: false
        0, // isAdmin: false
        verificationToken,
      ]);

    // Set up nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      auth: {
        user: "hasnaeelbahraoui918@gmail.com",
        pass: "kovl xvex ywlu wuwf", // Replace with actual password
      },
      logger: true,
      debug: true,
    });

    const BASE_URL = "http://localhost:3000"; // Your frontend base URL

    // Send a verification email
    const verificationLink = `${BASE_URL}/verify/${verificationToken}`;
    const mailOptions = {
      from: "hasnaeelbahraoui918@gmail.com",
      to: email,
      subject: "Email Verification",
      // html: `<p>Thank you for registering. Please verify your email by clicking the link below:</p>
      //        <a href="${verificationLink}">${verificationLink}</a>`,
      html: `
      <div style="
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        padding: 20px;
        text-align: center;
      ">
        <div style="
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        ">
          <!-- Logo avec dégradé bleu-violet -->
          <div style="
            display: inline-block;
            margin-bottom: 20px;
          ">
          <h1> 
            <img src="https://i.imgur.com/HWSsAWt.png" alt="Logo" style="
              width: 50px;
              height: 50px;
            "><strong> Vote</strong><i style="font-size: medium;"> sondage</i></h1>
          </div>
          <h1 style="
            color:rgb(23, 23, 87);
            font-size: 24px;
            margin-bottom: 20px;
          ">
            Email Verification
          </h1>
          <p style="
            color: #333333;
            font-size: 16px;
            line-height: 1.6;
            margin-bottom: 20px;
          ">
            Thank you for registering. Please verify your email by clicking the button below:
          </p>
          <!-- Bouton avec dégradé bleu-violet -->
          <a href="${verificationLink}" style="
            display: inline-block;
            background: linear-gradient(45deg,rgb(0, 115, 255),rgb(17, 51, 119));
            color: #ffffff;
            font-size: 16px;
            font-weight: bold;
            text-decoration: none;
            padding: 12px 24px;
            border-radius: 5px;
            margin-top: 20px;
          ">
            Verify My Email
          </a>
          <p style="
            color: #666666;
            font-size: 14px;
            margin-top: 30px;
          ">
            If you did not create an account, you can safely ignore this email.
          </p>
        </div>
      </div>
    `,
    };

    try {
      // Send the verification email
      await transporter.sendMail(mailOptions);
      console.log('Email sent successfully');
      
      // Send response back to the frontend only after successful email sending
      return res.status(201).json({
        message: "User registered successfully! Please verify your email.",
      });
    } catch (error) {
      console.error('Error sending email:', error);
      if (!res.headersSent) {
        // Send error response if email fails
        return res.status(500).json({
          message: 'An error occurred while sending the verification email.',
          error: error.message,
        });
      }
    }

  } catch (error) {
    console.error("Error occurred during registration:", error);
    if (!res.headersSent) {
      // Send generic error response if registration fails
      return res.status(500).json({
        message: "An error occurred during registration.",
        error: error.message, // Include detailed error message for debugging
      });
    }
  }
});

// Email verification route
app.get("/verify/:verificationToken", (req, res) => {
  const { verificationToken } = req.params;
  //console.log(verificationToken);
  const query = "SELECT * FROM user WHERE verificationToken = ?";
  db.query(query, [verificationToken], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    console.log(results);

    if (results.length === 0) {
      return res.status(404).json({ message: "Invalid or expired token" });
    }

    const user = results[0];

    // Update user's status to verified
    const updateQuery = "UPDATE user SET isVerified = 1 WHERE id = ?";
    db.query(updateQuery, [user.id], (updateErr, updateResult) => {
      if (updateErr) {
        console.error("Update error:", updateErr);
        return res
          .status(500)
          .json({ message: "Error verifying the user", error: updateErr });
      }

      // Respond to user
      return res.send(`
         <style>
    /* Styles personnalisés */
    .custom-alert {
      background-color: #d4edda; /* Vert clair */
      border-color: #c3e6cb; /* Bordure verte */
      color: #155724; /* Texte vert foncé */
      padding: 20px;
      border-radius: 10px;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .custom-alert h2 {
      font-size: 2rem;
      font-weight: bold;
      margin-bottom: 10px;
    }

    .custom-container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      text-align: center;
    }

    .custom-container p {
      font-size: 1.2rem;
      color: #333;
      margin-top: 20px;
    }

    /* Animation pour le texte de redirection */
    .redirect-text {
      animation: fadeIn 2s ease-in-out;
    }

    @keyframes fadeIn {
      0% {
        opacity: 0;
      }
      100% {
        opacity: 1;
      }
    }
  </style>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
            <div class="container mt-5">
              <div class="alert alert-success" role="alert">
                <h2>Email verified successfully!</h2>
              </div>
              <p>You will be redirected to the login page.</p>
            </div>

            <script>
              setTimeout(() => {
              window.location.replace('http://localhost:4200/login');  // Redirect to login page after 3 seconds
             }, 3000);
            </script>

         
      `);
    });
  });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // console.log(req.body);

  const query = "SELECT * FROM user WHERE email = ?";

  db.query(query, [username], async (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    if (results.length === 0) {
      console.log("User not found with email:", username);
      return res.status(404).json({ message: "User not found" });
    }

    const user = results[0];

    if (!user.isVerified) {
      console.log("User email is not verified:", username);
      return res.status(403).json({
        message: "Please verify your email before logging in.",
      });
    }

    try {
      // Compare passwords
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        console.log("Invalid password for user:", username);
        return res.status(401).json({ message: "Invalid password" });
      }

      // Redirect based on user role
      const response = {
        id_user: user.id,
        firstname: user.firstName,
        lastname: user.lastName,
        redirectUrl: user.isAdmin ? "dashbordadmin" : "dashborduser",
      };

      // Log the response data
      console.log("Sending response:", response);

      return res.status(200).json(response);
    } catch (bcryptError) {
      console.error("Password comparison error:", bcryptError);
      return res
        .status(500)
        .json({ message: "Password comparison failed", error: bcryptError });
    }
  });
});

app.post("/SendPassword", async (req, res) => {
  const { email } = req.body;

  try {
    // Check if the email exists
    const query = "SELECT * FROM user WHERE email = ?";
    const results = await dbQuery(query, [email]);

    if (results.length === 0) {
      return res.status(404).json({ message: "Email not found!" });
    }

    const user = results[0];
    const FRONTEND_BASE_URL = "http://localhost:4200";
    // Generate reset token and expiry time
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1-hour expiry
    const resetUrl = `${FRONTEND_BASE_URL}/resetpassword/${resetToken}`;

    // Save reset token and expiry to the database
    const updateQuery =
      "UPDATE user SET resetToken = ?, resetTokenExpiry = ? WHERE email = ?";
    await dbQuery(updateQuery, [resetToken, resetTokenExpiry, email]);

    // Configure the email transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      auth: {
        user: "hasnaeelbahraoui918@gmail.com",
        pass: "kovl xvex ywlu wuwf",
      },
    });

    const mailOptions = {
      from: "hasnaeelbahraoui918@gmail.com",
      to: email,
      subject: "Password Reset Request",
      // html: `<p>Click the link below to reset your password:</p>
      //        <a href="${resetUrl}">${resetUrl}</a>`,
      html: `
    <div style="
      font-family: Arial, sans-serif;
      background-color: #f4f4f4;
      padding: 20px;
      text-align: center;
    "> <div style="
            display: inline-block;
            margin-bottom: 20px;
          ">
          <h1> 
            <img src="https://i.imgur.com/HWSsAWt.png" alt="Logo" style="
              width: 50px;
              height: 50px;
            "><strong> Vote</strong><i style="font-size: medium;"> sondage</i></h1>
          </div>
      <div style="
        max-width: 600px;
        margin: 0 auto;
        background-color: #ffffff;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      ">
        <p style="
          color: #333333;
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 20px;
        ">
          Click the link below to reset your password:
        </p>
        <a href="${resetUrl}" style="
          display: inline-block;
          background-color: #007bff;
          color: #ffffff;
          font-size: 16px;
          font-weight: bold;
          text-decoration: none;
          padding: 12px 24px;
          border-radius: 5px;
          margin-top: 10px;
        ">
          Reset My Password
        </a>
        <p style="
          color: #666666;
          font-size: 14px;
          margin-top: 20px;
        ">
          If you did not request a password reset, you can safely ignore this email.
        </p>
      </div>
    </div>
  `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    res
      .status(200)
      .json({ message: "Password reset email sent, please check you inbox!" });
  } catch (error) {
    console.error("Unexpected error:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

app.post("/reset-password", async (req, res) => {
  const { token, password } = req.body;
  // console.log(token,password);

  if (!token || !password) {
    return res
      .status(400)
      .json({ message: "Token and password are required." });
  }

  try {
    // Step 1: Validate the token

    const query = "SELECT * FROM user WHERE resetToken = ?";
    const results = await dbQuery(query, [token]);

    if (results.length === 0) {
      return res.status(400).json({ message: "Invalid or expired token." });
    }

    const user = results[0];

    // Step 2: Hash the new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Step 3: Update the user's password in the database and clear the reset token
    const updateQuery = `
      UPDATE user
      SET password = ?, resetToken = NULL, resetTokenExpiry = NULL
      WHERE id = ?
    `;
    await dbQuery(updateQuery, [hashedPassword, user.id]);

    // Step 4: Respond to the client
    res.status(200).json({ message: "Password reset successful." });
  } catch (error) {
    console.error("Error resetting password:", error);
    res.status(500).json({ message: "Internal server error.", error });
  }
});

// app.post("/sondage", (req, res) => {
//   const { name: titre, user_id, description, datelimite: dateEnd, options } = req.body;
//   console.log("Options reçues:", options);

//   // Insert sondage into database
//   const insertQuery = `
//     INSERT INTO sondage (id_user, titre, description, createdAt, dateEnd)
//     VALUES (?, ?, ?, NOW(), ?)
//   `;

//   dbQuery(insertQuery, [user_id, titre, description, dateEnd])
//     .then(async result => {
//       const sondageId = result.insertId;

//       if (options && options.length > 0) {
//         try {
//           // Insérer chaque option une par une avec une boucle for
//           for (const optionText of options) {
//             const questionQuery = `
//               INSERT INTO options (id_sondage, option_name)
//               VALUES (?, ?)
//             `;
//             await dbQuery(questionQuery, [sondageId, optionText]);
//           }

//           // Une fois toutes les insertions terminées
//           res.status(201).json({ message: "Sondage created successfully with all options!" });
//         } catch (error) {
//           console.error("Error inserting options:", error);
//           res.status(500).json({ message: "Failed to insert options", error });
//         }
//       } else {
//         res.status(201).json({ message: "Sondage created successfully, no options provided!" });
//       }
//     })
//     .catch(error => {
//       console.error("Error inserting sondage:", error);
//       res.status(500).json({ message: "Failed to create sondage", error });
//     });
// });



app.post("/sondage", (req, res) => {
  const {
    name: titre,
    user_id,
    description,
    datelimite: dateEnd,
    options,
    isvote,
  } = req.body;
  console.log("Options reçues:", req.body);

  // Insert sondage into database
  const insertQuery = `
    INSERT INTO sondage (id_user, titre, description, createdAt, dateEnd,isVote)
    VALUES (?, ?, ?, NOW(), ?,?)
  `;

  dbQuery(insertQuery, [user_id, titre, description, dateEnd,isvote])
    .then(async (result) => {
      const sondageId = result.insertId;

      if (options && options.length > 0) {
        try {
          // Insérer chaque option une par une avec une boucle for
          for (const optionText of options) {
            const questionQuery = `
              INSERT INTO options (id_sondage, option_name)
              VALUES (?, ?)
            `;
            await dbQuery(questionQuery, [sondageId, optionText]);
          }

          
          res.status(201).json({
            message: "Sondage created successfully with all options!",
          });
        } catch (error) {
          console.error("Error inserting options:", error);
          res.status(500).json({ message: "Failed to insert options", error });
        }
      } else {
        res.status(201).json({
          message: "Sondage created successfully, no options provided!",
        });
      }
    })
    .catch((error) => {
      console.error("Error inserting sondage:", error);
      res.status(500).json({ message: "Failed to create sondage", error });
    });
});
app.get("/sondages", async (req, res) => {
  try {
    const query = `
      SELECT 
  s.id_sondage,
  s.titre,
  s.description,
  s.createdAt,
  s.dateEnd,
  o.id_option,
  o.option_name,
  COUNT(v.id_vote) AS vote_count,
  GROUP_CONCAT(DISTINCT u.firstName , ' ', u.lastName)  AS voted_users
FROM sondage s
LEFT JOIN options o ON s.id_sondage = o.id_sondage
LEFT JOIN vote v ON o.id_option = v.id_option
LEFT JOIN user u ON v.id_user = u.id
WHERE s.isAccepted = 1  -- Add this line to filter sondages where isAccepted is 1
GROUP BY s.id_sondage, o.id_option
    `;
    const results = await dbQuery(query);

    // Organiser les résultats par sondage
    const sondages = {};
    results.forEach((row) => {
      if (!sondages[row.id_sondage]) {
        sondages[row.id_sondage] = {
          id_sondage: row.id_sondage,
          titre: row.titre,
          description: row.description,
          createdAt: row.createdAt,
          dateEnd: row.dateEnd,
          isExpired: new Date(row.dateEnd) < new Date(),
          options: [],
        };
      }
      sondages[row.id_sondage].options.push({
        id_option: row.id_option,
        option_name: row.option_name,
        vote_count: row.vote_count,
        voted_users: row.voted_users ? row.voted_users.split(',') : [],
      });
    });

    // Convertir l'objet en tableau
    const sondagesArray = Object.values(sondages);

    res.status(200).json(sondagesArray);
  } catch (error) {
    console.error("Error fetching sondages:", error);
    res.status(500).json({ message: "Failed to fetch sondages", error });
  }
});
// app.get("/sondages", async (req, res) => {
//   try {
//     // Query to fetch all sondages
//     const sondagesQuery = `
//       SELECT id_sondage, id_user, titre, description, createdAt, dateEnd
//       FROM sondage
//     `;
//     const sondages = await dbQuery(sondagesQuery);

//     // Prepare a list to hold all sondages with their options
//     const sondagesWithOptions = [];

//     // Current date for comparison
//     const currentDate = new Date();

//     // Fetch options and vote counts for each sondage
//     for (const sondage of sondages) {
//       const optionsQuery = `
//         SELECT 
//           options.id_option, 
//           options.option_name,
//           COUNT(vote.id_option) AS vote_count
//         FROM options
//         LEFT JOIN vote ON options.id_option = vote.id_option
//         WHERE options.id_sondage = ?
//         GROUP BY options.id_option
//       `;
//       const options = await dbQuery(optionsQuery, [sondage.id_sondage]);

//       sondagesWithOptions.push({
//         id_sondage: sondage.id_sondage,
//         user_id: sondage.id_user,
//         titre: sondage.titre,
//         description: sondage.description,
//         createdAt: sondage.createdAt,
//         dateEnd: sondage.dateEnd,
//         isExpired: new Date(sondage.dateEnd) < currentDate,
//         options: options.map((opt) => ({
//           id_option: opt.id_option,
//           option_name: opt.option_name,
//           vote_count: opt.vote_count || 0, // Default to 0 if no votes
//         })),
//       });
//     }

//     // Send the response with all sondages and their options
//     res.status(200).json(sondagesWithOptions);
//   } catch (error) {
//     console.error("Error fetching sondages:", error);
//     res.status(500).json({ message: "Failed to fetch sondages", error });
//   }
// });



// app.post("/vote", (req, res) => {
//   const { id_option, id_user, id_sondage } = req.body;
//   console.log("Payload being sent:", req.body);

//   if (!id_option || !id_user || !id_sondage) {
//     return res.status(400).json({ message: "All fields are required!" });
//   }

//   // Query to check if the logged-in user is the creator of the sondage
//   const checkCreatorQuery = `
//     SELECT id_user FROM sondage
//     WHERE id_sondage = ?
//   `;

//   dbQuery(checkCreatorQuery, [id_sondage])
//     .then(result => {
//       if (result.length === 0) {
//         return res.status(404).json({ message: "Sondage not found!" });
//       }

//       const creatorId = result[0].id_user;

//       // Compare the logged-in user id (id_user) with the sondage creator's id (creatorId)
//       if (creatorId === id_user) {
//         return res.status(403).json({ message: "You are the creator of this sondage and cannot vote!" });
//       }

//       // Query to check if the user has already voted for this sondage
//       const checkVoteQuery = `
//         SELECT * FROM vote
//         WHERE id_user = ? AND id_sondage = ?
//       `;

//       return dbQuery(checkVoteQuery, [id_user, id_sondage])
//         .then(existingVotes => {
//           if (existingVotes.length > 0) {
//             // User has already voted, update the existing vote
//             const updateVoteQuery = `
//               UPDATE vote
//               SET id_option = ?
//               WHERE id_user = ? AND id_sondage = ?
//             `;

//             return dbQuery(updateVoteQuery, [id_option, id_user, id_sondage])
//               .then(() => {
//                 res.status(200).json({ message: "Vote updated successfully!" });
//               })
//               .catch(error => {
//                 console.error("Error updating vote:", error);
//                 res.status(500).json({ message: "Failed to update vote", error });
//               });
//           } else {
//             // No existing vote, insert a new one
//             const insertVoteQuery = `
//               INSERT INTO vote (id_option, id_user, id_sondage)
//               VALUES (?, ?, ?)
//             `;

//             return dbQuery(insertVoteQuery, [id_option, id_user, id_sondage])
//               .then(() => {
//                 res.status(201).json({ message: "Vote recorded successfully!" });
//               })
//               .catch(error => {
//                 console.error("Error inserting vote:", error);
//                 res.status(500).json({ message: "Failed to record vote", error });
//               });
//           }
//         })
//         .catch(error => {
//           console.error("Error checking existing vote:", error);
//           res.status(500).json({ message: "Failed to process vote", error });
//         });
//     })
//     .catch(error => {
//       console.error("Error checking sondage creator:", error);
//       res.status(500).json({ message: "Failed to process vote", error });
//     });
// });


app.post("/vote", (req, res) => {
  const { id_option, id_user, id_sondage } = req.body;
  console.log("Payload being sent:", req.body);

  if (!id_option || !id_user || !id_sondage) {
    return res.status(400).json({ message: "All fields are required!" });
  }

  // Étape 1: Vérifier si le sondage existe et récupérer ses détails
  const getSondageQuery = `
    SELECT id_user, isvote FROM sondage
    WHERE id_sondage = ?
  `;

  dbQuery(getSondageQuery, [id_sondage])
    .then(result => {
      if (result.length === 0) {
        return res.status(404).json({ message: "Sondage not found!" });
      }

      const { id_user: creatorId, isvote } = result[0];

      // Vérifier si l'utilisateur est le créateur du sondage
      if (creatorId === id_user) {
        return res.status(403).json({ message: "You are the creator of this sondage and cannot vote!" });
      }

      // Étape 2: Vérifier si l'utilisateur a déjà voté pour ce sondage
      const checkVoteQuery = `
        SELECT * FROM vote
        WHERE id_user = ? AND id_sondage = ?
      `;

      return dbQuery(checkVoteQuery, [id_user, id_sondage])
        .then(existingVotes => {
          if (existingVotes.length > 0) {
            // Étape 3: Si `isvote = true`, empêcher la mise à jour
            if (isvote) {
              return res.status(403).json({ message: "You can only vote once for this sondage!" });
            }

            // Si `isvote = false`, permettre la mise à jour
            const updateVoteQuery = `
              UPDATE vote
              SET id_option = ?
              WHERE id_user = ? AND id_sondage = ?
            `;

            return dbQuery(updateVoteQuery, [id_option, id_user, id_sondage])
              .then(() => {
                res.status(200).json({ message: "Vote updated successfully!" });
              })
              .catch(error => {
                console.error("Error updating vote:", error);
                res.status(500).json({ message: "Failed to update vote", error });
              });
          } else {
            // Étape 4: Si aucune vote existant, insérer un nouveau vote
            const insertVoteQuery = `
              INSERT INTO vote (id_option, id_user, id_sondage)
              VALUES (?, ?, ?)
            `;

            return dbQuery(insertVoteQuery, [id_option, id_user, id_sondage])
              .then(() => {
                res.status(201).json({ message: "Vote recorded successfully!" });
              })
              .catch(error => {
                console.error("Error inserting vote:", error);
                res.status(500).json({ message: "Failed to record vote", error });
              });
          }
        })
        .catch(error => {
          console.error("Error checking existing vote:", error);
          res.status(500).json({ message: "Failed to process vote", error });
        });
    })
    .catch(error => {
      console.error("Error checking sondage details:", error);
      res.status(500).json({ message: "Failed to process vote", error });
    });
});



// Route to fetch all users
app.get('/listusers', (req, res) => {
  const query = 'SELECT * FROM user'; // Replace 'users' with your table name
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching users:', err);
      return res.status(500).send('Error fetching users');
    }
    res.json(results); // Send data as JSON
  });
});


////
app.get("/sondages/results", async (req, res) => {
  try {
    // Query to fetch all sondages with their options and vote counts
    const sondagesQuery = `
      SELECT 
        sondage.id_sondage, 
        sondage.titre, 
        sondage.description, 
        sondage.createdAt, 
        sondage.dateEnd,
        options.id_option, 
        options.option_name,
        COUNT(vote.id_option) AS vote_count
      FROM sondage
      LEFT JOIN options ON sondage.id_sondage = options.id_sondage
      LEFT JOIN vote ON options.id_option = vote.id_option
      GROUP BY sondage.id_sondage, options.id_option
      ORDER BY sondage.createdAt DESC
    `;

    const results = await dbQuery(sondagesQuery);

    // Organize the results by sondage
    const sondagesWithResults = results.reduce((acc, row) => {
      const sondage = acc.find(s => s.id_sondage === row.id_sondage);
      if (sondage) {
        sondage.options.push({
          id_option: row.id_option,
          option_name: row.option_name,
          vote_count: row.vote_count || 0,
        });
      } else {
        acc.push({
          id_sondage: row.id_sondage,
          titre: row.titre,
          description: row.description,
          createdAt: row.createdAt,
          dateEnd: row.dateEnd,
          options: [{
            id_option: row.id_option,
            option_name: row.option_name,
            vote_count: row.vote_count || 0,
          }],
        });
      }
      return acc;
    }, []);

    res.status(200).json(sondagesWithResults);
  } catch (error) {
    console.error("Error fetching sondage results:", error);
    res.status(500).json({ message: "Failed to fetch sondage results", error });
  }
});


// API to get users
app.get('/api/users', (req, res) => {
  let sql = 'SELECT * FROM user';
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});

// API to get surveys
app.get('/api/surveys', (req, res) => {
  let sql = 'SELECT * FROM sondage';
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});

// API to get votes
app.get('/api/votes', (req, res) => {
  let sql = 'SELECT * FROM vote';
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});

app.get('/api/poll-results', (req, res) => {
  let sql = `
   SELECT 
  sondage.id_sondage, 
  sondage.titre, 
  sondage.description, 
  sondage.createdAt, 
  sondage.dateEnd,
  options.id_option, 
  options.option_name,
  COUNT(vote.id_option) AS vote_count,
  (COUNT(vote.id_option) * 100.0 / SUM(COUNT(vote.id_option)) OVER (PARTITION BY sondage.id_sondage)) AS vote_percentage
FROM sondage
LEFT JOIN options ON sondage.id_sondage = options.id_sondage
LEFT JOIN vote ON options.id_option = vote.id_option
GROUP BY sondage.id_sondage, options.id_option
ORDER BY sondage.createdAt DESC;
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Erreur lors de la récupération des résultats des sondages.');
    }

    // Structurer les données par sondage
    const polls = {};
    result.forEach(row => {
      if (!polls[row.id_sondage]) {
        polls[row.id_sondage] = {
          id_sondage: row.id_sondage,
          titre: row.titre,
          description: row.description,
          createdAt: row.createdAt,
          dateEnd: row.dateEnd,
          options: []
        };
      }
      polls[row.id_sondage].options.push({
        id_option: row.id_option,
        option_name: row.option_name,
        vote_count: row.vote_count
      });
    });

    // Convertir l'objet en tableau
    const formattedResults = Object.values(polls);
    res.send(formattedResults);
  });
});








app.get("/sondagesd", async (req, res) => {
  try {
    // Requête SQL pour récupérer les sondages avec les options et les utilisateurs qui ont voté
    const query = `
      SELECT 
        sondage.id_sondage,
        sondage.titre,
        sondage.description,
        sondage.createdAt,
        sondage.dateEnd,
        options.id_option,
        options.option_name,
        COUNT(vote.id_option) AS vote_count,
        GROUP_CONCAT(DISTINCT user.username) AS voted_users
      FROM sondage
      LEFT JOIN options ON sondage.id_sondage = options.id_sondage
      LEFT JOIN vote ON options.id_option = vote.id_option
      LEFT JOIN user ON vote.id_user = user.id_user
      GROUP BY sondage.id_sondage, options.id_option;
    `;

    const results = await dbQuery(query);

    // Structurer les résultats
    const sondages = [];
    const currentDate = new Date();

    results.forEach((row) => {
      const sondage = sondages.find((s) => s.id_sondage === row.id_sondage);

      if (!sondage) {
        // Créer un nouveau sondage
        sondages.push({
          id_sondage: row.id_sondage,
          titre: row.titre,
          description: row.description,
          createdAt: row.createdAt,
          dateEnd: row.dateEnd,
          isExpired: new Date(row.dateEnd) < currentDate,
          options: [],
        });
      }

      // Ajouter l'option au sondage
      const currentSondage = sondages.find((s) => s.id_sondage === row.id_sondage);
      currentSondage.options.push({
        id_option: row.id_option,
        option_name: row.option_name,
        vote_count: row.vote_count || 0,
        voted_users: row.voted_users ? row.voted_users.split(',') : [],
      });
    });

    // Envoyer la réponse
    res.status(200).json(sondages);
  } catch (error) {
    console.error("Error fetching sondages:", error);
    res.status(500).json({ message: "Failed to fetch sondages", error });
  }
});

app.get("/getuserinfo/:id", (req, res) => {
  const userId = req.params.id;

  const query = `
    SELECT id, firstname, lastname, birthday, city, phoneNumber, email
    FROM user
    WHERE id = ?
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json(results[0]);
  });
});

app.put("/updateuserinfo/:id", (req, res) => {
  const userId = req.params.id;
  const { firstname, lastname, birthday, city, phone, email } = req.body;

  // Vérification des données avant la requête
  if (!firstname || !lastname || !birthday || !city || !phone || !email) {
    return res.status(400).json({ message: "Tous les champs sont requis." });
  }

  const query = `
    UPDATE user
    SET firstname = ?, lastname = ?, birthday = ?, city = ?, phoneNumber = ?, email = ?
    WHERE id = ?
  `;

  db.query(
    query,
    [firstname, lastname, birthday, city, phone, email, userId],
    (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ message: "Erreur de la base de données", error: err });
      }

      if (results.affectedRows === 0) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
      }

      res.status(200).json({ message: "Profil mis à jour avec succès" });
    }
  );
});


app.get("/sondagesAccepted", async (req, res) => {
  try {
    // Query to fetch all sondages
    const sondagesQuery = `
      SELECT id_sondage, id_user, titre, description, createdAt, dateEnd
      FROM sondage where isAccepted=0
    `;
    const sondages = await dbQuery(sondagesQuery);

    // Prepare a list to hold all sondages with their options
    const sondagesWithOptions = [];

    // Current date for comparison
    const currentDate = new Date();

    // Fetch options and vote counts for each sondage
    for (const sondage of sondages) {
      const optionsQuery = `
        SELECT 
          options.id_option, 
          options.option_name,
          COUNT(vote.id_option) AS vote_count
        FROM options
        LEFT JOIN vote ON options.id_option = vote.id_option
        WHERE options.id_sondage = ?
        GROUP BY options.id_option
      `;
      const options = await dbQuery(optionsQuery, [sondage.id_sondage]);

      sondagesWithOptions.push({
        id_sondage: sondage.id_sondage,
        user_id: sondage.id_user,
        titre: sondage.titre,
        description: sondage.description,
        createdAt: sondage.createdAt,
        dateEnd: sondage.dateEnd,
        isExpired: new Date(sondage.dateEnd) < currentDate,
        options: options.map((opt) => ({
          id_option: opt.id_option,
          option_name: opt.option_name,
          vote_count: opt.vote_count || 0, // Default to 0 if no votes
        })),
      });
    }

    // Send the response with all sondages and their options
    res.status(200).json(sondagesWithOptions);
  } catch (error) {
    console.error("Error fetching sondages:", error);
    res.status(500).json({ message: "Failed to fetch sondages", error });
  }
});



app.post('/confirm', (req, res) => {
  // console.log(req.body); // Check the incoming data
  // res.send('OK');
  const { sondageId } = req.body;

  if (!sondageId) {
    return res.status(400).json({ message: 'Sondage ID is required.' });
  }

  const updateQuery = `
    UPDATE sondage
    SET isAccepted = 1
    WHERE id_sondage = ?
  `;
  db.query(updateQuery, [sondageId], (error, result) => {
    if (error) {
      console.error('Error updating sondage:', error);
      return res.status(500).json({ message: 'Failed to update sondage.', error });
    }
    if (result.affectedRows > 0) {
     return res.status(200).json({ message: 'Sondage state updated successfully.' });
    } else {
      return res.status(404).json({ message: 'Sondage not found.' });
    }
  });
});




// Route pour récupérer les sondages créés par un utilisateur spécifique
app.get("/api/mes-sondages/:userId", async (req, res) => {
  const userId = req.params.userId;

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  try {
    const query = `
      SELECT * FROM sondage
      WHERE id_user = ?
      ORDER BY createdAt DESC
    `;
    const [sondages] = await db.promise().query(query, [userId]);

    res.status(200).json(sondages);
  } catch (error) {
    console.error("Error fetching user's sondages:", error);
    res.status(500).json({ message: "Failed to fetch user's sondages", error });
  }
});



app.post('/updatesondageuser', async (req, res) => {
  const { id_sondage, titre, description, dateEnd, options, isvote } = req.body;

  // Validate required fields
  if (!id_sondage || !titre || !description || !dateEnd) {
    return res.status(400).json({ message: "All fields are required!" });
  }

  try {
    // Update the main sondage details
    const updateSondageQuery = `
      UPDATE sondage
      SET titre = ?, description = ?, dateEnd = ?, isvote= ?
      WHERE id_sondage = ?
    `;
    await dbQuery(updateSondageQuery, [titre, description, dateEnd,isvote, id_sondage]);

    // Handle options update
    if (options && options.length > 0) {
      // Delete existing options for the sondage
      const deleteOptionsQuery = `
        DELETE FROM options
        WHERE id_sondage = ?
      `;
      await dbQuery(deleteOptionsQuery, [id_sondage]);

      // Insert the updated options
      for (const option of options) {
        const insertOptionQuery = `
          INSERT INTO options (id_sondage, option_name)
          VALUES (?, ?)
        `;
        await dbQuery(insertOptionQuery, [id_sondage, option]);
      }
    }

    res.status(200).json({ message: "Sondage updated successfully!" });
  } catch (error) {
    console.error("Error updating sondage:", error);
    res.status(500).json({ message: "Failed to update sondage", error });
  }
});


app.get("/sondagesOfUsers/:iduser", async (req, res) => {
  const { iduser } = req.params;

  try {
    const sondagesQuery = `
      SELECT *
      FROM sondage
      WHERE id_user = ?
    `;
    const sondages = await dbQuery(sondagesQuery, [iduser]);

    if (!sondages.length) {
      return res.status(404).json({ message: "No sondages found for this user." });
    }

    
    const sondagesWithOptions = [];
    const currentDate = new Date();

    
    for (const sondage of sondages) {
      const optionsQuery = `
        SELECT 
          options.id_option, 
          options.option_name,
          COUNT(vote.id_option) AS vote_count
        FROM options
        LEFT JOIN vote ON options.id_option = vote.id_option
        WHERE options.id_sondage = ?
        GROUP BY options.id_option
      `;
      const options = await dbQuery(optionsQuery, [sondage.id_sondage]);

      sondagesWithOptions.push({
        id_sondage: sondage.id_sondage,
        user_id: sondage.id_user,
        titre: sondage.titre,
        description: sondage.description,
        createdAt: sondage.createdAt,
        dateEnd: sondage.dateEnd,
        isExpired: new Date(sondage.dateEnd) < currentDate,
        options: options.map((opt) => ({
          id_option: opt.id_option,
          option_name: opt.option_name,
          vote_count: opt.vote_count || 0,
        })),
        isvote: sondage.isvote,
      });
    }

    res.status(200).json(sondagesWithOptions);
  } catch (error) {
    console.error("Error fetching sondages:", error);
    res.status(500).json({ message: "Failed to fetch sondages", error });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});


// // Fetch all sondages
// app.get("/sondages", async (req, res) => {
//   try {
//     const query = `
//       SELECT * FROM sondage
//       ORDER BY createdAt DESC
//     `;
//     const sondages = await dbQuery(query);

//     res.status(200).json(sondages);
//   } catch (error) {
//     console.error("Error fetching sondages:", error);
//     res.status(500).json({ message: "Failed to fetch sondages", error });
//   }
// });
