import moongoose from  'mongoose';


const Post = moongoose.Schema({
    name : { type:  String, required: true },
    prompt : { type:  String, required: true },
    photo : { type:  String, required: true },
});

const PostSchema = moongoose.model('Post', Post);
export default PostSchema;