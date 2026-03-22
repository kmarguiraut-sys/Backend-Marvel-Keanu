require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");
// const fileUpload = require("express-fileupload");
// i IMPORT useEffect ?

const cloudinary = require("cloudinary").v2;
const app = express();
app.use(cors());
app.use(express.json());

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_PUBLIC_KEY,
  api_secret: process.env.CLOUD_SECRET_KEY,
});

// const convertToBase64 = (file) => {
//   return `data:${file.mimetype};base64,${file.data.toString("base64")}`;
// };

app.get("/characters", async (req, res) => {
  try {
    // console.log(req.query); // { name: 'spider', limit: '50', page: '3' }

    // formule pagination :
    // skip = (page - 1) * limit

    let limit = 100;
    let skip = 0;
    // déterminer si on reçoit des paramètre query :
    let queries = "";
    if (req.query.name) {
      queries = queries + "&name=" + req.query.name;
    }
    if (req.query.limit) {
      // changer la limit qui etait à 100 par défaut :
      limit = req.query.limit;
      // puis changer la requete :
      queries = queries + "&limit=" + req.query.limit;
    }
    if (req.query.page) {
      queries = queries + "&skip=" + (req.query.page - 1) * limit;
    }
    // envoyer la requête à l'API
    const response = await axios.get(
      process.env.MARVEL_API_URL +
        "/characters?apiKey=" +
        process.env.API_KEY +
        queries,
    );
    // renvoyer la réponse de la requête au front
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

app.get("/comics", async (req, res) => {
  try {
    let limit = 100;
    let queries = "";

    if (req.query.title) {
      queries += "&title=" + req.query.title;
    }
    if (req.query.limit) {
      limit = req.query.limit;
      queries += "&limit=" + req.query.limit;
    }
    if (req.query.page) {
      queries += "&skip=" + (req.query.page - 1) * limit;
    }

    const response = await axios.get(
      process.env.MARVEL_API_URL +
        "/comics?apiKey=" +
        process.env.API_KEY +
        queries,
    );

    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/comic/:comicId", async (req, res) => {
  try {
    const response = await axios.get(
      "https://lereacteur-marvel-api.herokuapp.com/comic/" +
        req.params.comicId +
        "?apiKey=" +
        process.env.API_KEY,
    );
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/comics/:characterId", async (req, res) => {
  try {
    const response = await axios.get(
      "https://lereacteur-marvel-api.herokuapp.com/comics?characterId=" +
        req.params.characterId +
        "&apiKey=" +
        process.env.API_KEY,
    );
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/character/:characterId", async (req, res) => {
  try {
    const response = await axios.get(
      "https://lereacteur-marvel-api.herokuapp.com/character/" +
        req.params.characterId +
        "?apiKey=" +
        process.env.API_KEY,
    );
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/signup", async (req, res) => {
  try {
    const response = await axios.post(
      `https://site--backend-react-keanu--zwjdy7r2ycpp.code.run/signup`,
      {
        email: req.body.email,
        username: req.body.username,
        password: req.body.password,
        newsletter: req.body.newsletter,
      },
    );

    return res.status(200).json(response.data);
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }

    return res.status(500).json({ message: error.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const response = await axios.post(
      `https://site--backend-react-keanu--zwjdy7r2ycpp.code.run/login`,
      {
        email: req.body.email,
        password: req.body.password,
      },
    );

    return res.status(200).json(response.data);
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }

    return res.status(500).json({ message: error.message });
  }
});

app.all(/.*/, (req, res) => {
  return res.status(404).json("Page not found");
});

app.listen(process.env.PORT || 3000, () => {
  // Mon serveur va écouter le port 3000
  console.log("Server has started"); // Quand je vais lancer ce serveur, la callback va être appelée
});
