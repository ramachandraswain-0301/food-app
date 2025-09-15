const bcrypt = require("bcrypt");
const saltRounds = 10;

async function hashPassword(password){
    const hashedPassword = await bcrypt.hash(password,saltRounds)
    return hashedPassword
}


async function matchPassword (inputpassword,hashedpassword){
    const match =await bcrypt.compare(inputpassword,hashedpassword)
    if(match){
        return true
    }else{
        return false
    }
}

module.exports = {hashPassword,matchPassword} ;