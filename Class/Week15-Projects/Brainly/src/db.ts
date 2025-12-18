import { model, Schema, Types} from "mongoose";

const UserScheme = new Schema({
    username: { type: String, unique: true, sparse: true },
    password: String, // Optional for Google users
    googleId: { type: String, unique: true, sparse: true },
    email: String,
    displayName: String,
    avatar: String,
})

export const UserModel = model("Users", UserScheme)

const TagsSchema = new Schema({
    title: { type: String, required: true, unique: true}
})

export const TagsModel = model("Tags", TagsSchema)

const contentTypes = [
    'text',
    'document',
    'image',
    'video',
    'link',
    'youtube',
    'twitter',
    'article',
    'audio',
    'reddit',
    'notion',
    'github',
    'medium',
    'book',
    'podcast',
    'course'
]
const ContentSchema = new Schema({
    title: {type: String, required: true},
    link: { type: String, required: true },
    type: { type: String, enum: contentTypes, required: true},
    tags: [{ type: Types.ObjectId, ref: 'Tags' }],
    userId: { type: Types.ObjectId, ref: 'Users', required: true },
    // authorId: { type: Types.ObjectId, ref: 'Users', required: true },
})

export const ContentModel = model("Content", ContentSchema)

const linkSchema = new Schema({
  hash: { type: String, required: true }, // unique string generated for the user
  userId: { type: Types.ObjectId, ref: 'Users', required: true },
});

export const linkModel = model("Links", linkSchema)

