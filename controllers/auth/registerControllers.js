import Joi from 'joi';
import { User } from '../../models/index.js';
import CustomErrorHandler from '../../services/CustomErrorHandler.js';


const registerControllers = {
    async register(req, res, next) {
       //Checklist
       // [] validate the request
       // [] authorize the request
       // [] check if-user is in the database already
       // [] perpare model
       // [] store in database
       // [] generate jwt token
       // [] send response


       //Validation
       const registerSchema = Joi.object({
          name: Joi.string().min(3).max(30).required(),
          email: Joi.string().email().required(),
          password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required(),
          repeat_password: Joi.ref('password')
       });

         console.log(req.body);
         const { error } = registerSchema.validate(req.body);


         if (error) {
            return next(error);
            
         }
        
         // check if user is in the database already

         try{
             
            const  exist = await User.exists({ email: req.body.email });
            if (exist) {
               return next(CustomErrorHandler.alreadyExists('This email is already taken.'));
            }
         } catch(err) {
             return next(err);
         }

       res.json({ message: "Hello from Express"});
    }
};


export default registerControllers;