import bcrypt from "bcrypt";
const saltRounds = 10;
const myPlaintextPassword = "MyPass123";
const someOtherPlaintextPassword = "not_bacon";

const hash = await bcrypt.hash(myPlaintextPassword, saltRounds);

const hash2 = await bcrypt.hash(myPlaintextPassword, saltRounds);

const compare = await bcrypt.compare(myPlaintextPassword, hash2);

console.log({ 
    myPlaintextPassword, 
    hash, 
    isEqual: hash === hash2, 
    compare 
});
