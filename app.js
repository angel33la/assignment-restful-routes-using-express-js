const express = require('express');
const app = express();
const port = 8080;
// import contact data 
const { ContactModel, Pager, sortContacts, filterContacts } = require("@jworkman-fs/asl");

// Middleware to parse JSON bodies
app.use(express.json());

app.get('/', (req, res) => {
    res.send({ "status": "ok" });
});

import { ContactModel } from "@jworkman-fs/asl"

const update = (req, res) => {
  try { // Place your CRUD code here inside the try block

    // Update the contact
    ContactModel.update( req.params.id, res.body )
    
    // Issue the redirect
    res.status( 303 ).redirect( `/contacts/${req.params.id}` )
    
  } catch (e) { // Define your error handling here in the catch block

    switch(e.name) {
        case "InvalidContactError":
            return res.status(400).json({ message: e.message })
            break;
        case "ContactNotFoundError":
            return res.status(404).json({ message: e.message })
            break;
        case "DuplicateContactResourceError":
            return res.status(409).json({ message: e.message })
            break;
        case "InvalidContactFieldError":
            return res.status(417).json({ message: e.message })
            break;
        case "InvalidContactSchemaError":
            return res.status(400).json({ message: e.message })
            break;
        case "PagerOutOfRangeError":
            return res.status(400).json({ message: e.message })
            break;
        case "InvalidEnumError":
            return res.status(400).json({ message: e.message })
            break;
        case "PagerLimitExceededError":
            return res.status(406).json({ message: e.message })
            break;
        default:
            return res.status(500).json(e)
            break;
    }
}
}

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});