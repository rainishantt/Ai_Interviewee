
require("dotenv").config();

const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

async function checkModels() {
  try {
    const models = await groq.models.list();

    console.log("\nAvailable Groq Models:\n");

    models.data.forEach((model) => {
      if (model.active) {
        console.log(model.id);
      }
    });

  } catch (error) {
    console.log("Error:", error.message);
  }
}

checkModels();
