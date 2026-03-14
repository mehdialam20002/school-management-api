const db = require("../config/db");
const calculateDistance = require("../utils/distance");

exports.addSchool = (req, res) => {

  const { name, address, latitude, longitude } = req.body;

  if (!name || !address || !latitude || !longitude) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql = "INSERT INTO schools (name,address,latitude,longitude) VALUES (?,?,?,?)";

  db.query(sql,[name,address,latitude,longitude],(err,result)=>{

    if(err){
      return res.status(500).json(err);
    }

    res.json({
      message:"School added successfully",
      id:result.insertId
    });

  });

};



exports.listSchools = (req,res)=>{

  const { latitude, longitude } = req.query;

  if(!latitude || !longitude){
    return res.status(400).json({message:"Latitude and longitude required"});
  }

  db.query("SELECT * FROM schools",(err,schools)=>{

    if(err){
      return res.status(500).json(err);
    }

    const sortedSchools = schools.map((school)=>{

      const distance = calculateDistance(
        latitude,
        longitude,
        school.latitude,
        school.longitude
      );

      return {...school, distance};

    }).sort((a,b)=>a.distance - b.distance);

    res.json(sortedSchools);

  });

};
