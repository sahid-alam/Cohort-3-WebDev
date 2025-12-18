import express from 'express';
import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose'; // does not need @types/mongoose, already have .d.ts file
import jwt from 'jsonwebtoken' // it does not have types, so we need to install @types/jsonwebtoken
import { config } from './config';
import { ContentModel, linkModel, UserModel } from './db';
import { userMiddleware } from './middleware';
import { random } from './utils';
import cors from 'cors'
import passport from './auth/passport'; // Import passport config

const PORT = 3000;

const app = express();

app.use(express.json()); // to parse JSON bodies, im expecting the body to be in JSON format
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials: true
}))
app.use(passport.initialize())

// mongodb+srv://sahidalam2709:<password>@cluster0.jod3z.mongodb.net/Brainly
const connectDB = async () => {
  try {
    await mongoose.connect(config.MongoURL);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
};

connectDB();

// first create the schema then fill these
app.post('/api/v1/signup',async (req: Request, res: Response) => {
    // Zod valaidations, hash the password - TODO
    const username = req.body.username
    const password = req.body.password

    // Input validation
    if (!username || !password) {
        res.status(400).json({
            message: "Username and password are required"
        })
        return
    }

    if (password.length < 6) {
        res.status(400).json({
            message: "Password must be at least 6 characters"
        })
        return
    }

    try {
         await UserModel.create({
            username,
            password
        })

        res.status(201).json({
            message: "User created successfully",
        })
    } catch (error: any) {
        // MongoDB duplicate key error
        if (error.code === 11000) {
            res.status(409).json({
                message: "Username already exists",
            })
        } else {
            console.error('Signup error:', error)
            res.status(500).json({
                message: "Error creating user"
            })
        }
    }
})

app.post('/api/v1/signin', async (req: Request, res: Response) => {
    const username = req.body.username
    const password = req.body.password

    // Validate input
    if (!username || !password) {
        res.status(400).json({
            message: 'Username and password are required'
        })
        return
    }

    try {
        const existingUser = await UserModel.findOne({
            username: username,
        })

        // Check if user exists and password matches
        if(!existingUser || existingUser.password !== password) {
            res.status(401).json({
                message: 'Invalid username or password'
            })
            return
        }

        // Generate token with expiration
        const token = jwt.sign({
            id: existingUser._id.toString()
        }, config.JWT_Secret, {
            expiresIn: '7d' // Token expires in 7 days
        })

        res.json({
            token: token,
            message: 'Login successful'
        })

    } catch (error) {
        console.error('Sign-in error:', error)
        res.status(500).json({
            message: 'Internal server error during sign-in'
        })
    }
})

// Google OAuth routes
app.get('/api/v1/auth/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false
  })
);

app.get('/api/v1/auth/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: 'http://localhost:5173/signin?error=google_auth_failed'
  }),
  (req: any, res: Response) => {
    try {
      // Generate JWT token
      const token = jwt.sign(
        { id: req.user._id.toString() },
        config.JWT_Secret,
        { expiresIn: '7d' }
      );

      // Redirect to frontend with token
      res.redirect(`http://localhost:5173/auth/callback?token=${token}`);
    } catch (error) {
      console.error('Google callback error:', error);
      res.redirect('http://localhost:5173/signin?error=token_generation_failed');
    }
  }
);

app.post('/api/v1/content', userMiddleware, async (req: Request, res: Response) => {
    const { title, link, type, tags } = req.body;
    const userId = req.userId
    
    try {
        await ContentModel.create({
            title,
            link,
            type,
            tags: [],
            userId: req.userId
        })
        res.json({
            message: "Content created successfully",
        })
    } catch (err: unknown) {
        if ( err instanceof Error){
            res.status(500).json({
                message: "Error creating content",
                error: err.message
            })
        } else {
            res.status(500).json({
                message: "Unknown error occurred while creating content"
            })
        }
    }
})

app.get('/api/v1/content', userMiddleware, async (req: Request, res: Response) => {
    const userId = req.userId;
    try {
        const content = await ContentModel.find({
            userId
        }).populate('userId', "username") // 2nd argument returns only selected fields from the user model, " username password _id"

        res.json({
            content: content
        })
        
    } catch (err : unknown) {
         res.status(500).json({
            message: "Error fetching content",
            error: (err as Error).message
        });
        
    }
    
})

app.delete('/api/v1/content', userMiddleware, async (req: Request, res: Response) => {
    const userId = req.userId;
    const contentId = req.body.contentId;

    if (!contentId) {
        res.status(400).json({
            message: "Content ID is required"
        })
        return
    }

    try {
        const result = await ContentModel.deleteOne({
            _id: contentId,
            userId
        })

        if (result.deletedCount === 0) {
            res.status(404).json({
                message: "Content not found or unauthorized"
            })
            return
        }

        res.json({
            message: "Content deleted successfully"
        })
    } catch (error) {
        console.error('Delete error:', error)
        res.status(500).json({
            message: "Error deleting content"
        })
    }

})

app.post('/api/v1/brain/share', userMiddleware, async (req: Request, res: Response) => {
    const share = req.body.share;

    try {
        if (share) {
            const existingLink = await linkModel.findOne({
                userId: req.userId
            })

            if (existingLink) {
                res.json({
                    hash: `share/${existingLink.hash}`
                })
            } else {
                const hash = random(10)
                await linkModel.create({
                    userId: req.userId,
                    hash
                })
                res.json({
                    hash: `share/${hash}`
                })
            }
        } else {
            await linkModel.deleteOne({
                userId: req.userId
            })
            res.json({
                message: "link removed"
            })
        }
    } catch (error) {
        console.error('Share brain error:', error)
        res.status(500).json({
            message: "Error managing share link"
        })
    }

})

app.get('/api/v1/brain/share/:shareLink', async (req: Request, res: Response) => {
    const hash = req.params.shareLink

    const link = await linkModel.findOne({
        hash: hash
    })

    if(!link) {
        res.status(411).json({
            message: "sorry worng input"
        })
        return // early returning
    }

    const user = await UserModel.findOne({
        _id: link.userId.toString() // _id cause , in usermodel, userid is set as ObjectId 
    })

    if(!user) {
        res.status(411).json({
            message: "user not found"
        })
        return
    }

    const content = await ContentModel.find({
        userId: link.userId.toString() 
    })

    res.json({
        username: user.username,
        content
    })


})


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
