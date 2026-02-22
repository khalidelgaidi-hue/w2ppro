const axios = require('axios');

async function testElectricity(area = "SE3") {
  const url = `http://localhost:3000/electricity/prices/${area}`;

  console.log("🔌 Testar endpoint:", url);

  try {
    const res = await axios.get(url);

    console.log("\n✅ API-svar mottaget!\n");

    console.log("📍 Område:", res.data.area);
    console.log("📊 Today:", Array.isArray(res.data.today) ? res.data.today.length + " datapunkter" : "null");
    console.log("📊 Yesterday:", Array.isArray(res.data.yesterday) ? res.data.yesterday.length + " datapunkter" : "null");
    console.log("📊 Tomorrow:", Array.isArray(res.data.tomorrow) ? res.data.tomorrow.length + " datapunkter" : "null");
    console.log("📊 History:", Array.isArray(res.data.history) ? res.data.history.length + " datapunkter" : "null");

    console.log("\n📈 Summary:");
    console.log(res.data.summary);

  } catch (err) {
    console.error("\n❌ Fel vid API-anrop:");

    if (err.response) {
      console.error("Status:", err.response.status);
      console.error("Data:", err.response.data);
    } else {
      console.error("Error:", err.message);
    }
  }
}

testElectricity("SE3");
