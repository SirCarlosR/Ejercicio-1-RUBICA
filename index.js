const express = require('express');
const app = express();
const port = 3500;

app.use(express.json());

app.get('/convert/celsius-to-fahrenheit/:value', (req, res) => {
    let valor1 = parseFloat(req.params.value);
    res.json({
        temperatura: ((valor1 * 9) / 5) + 32,
        unidad: '°F'
    });
});
    
app.get('/convert/fahrenheit-to-celsius/:value', (req, res) => {
    let valor2 = parseFloat(req.params.value);
    res.json({
        temperatura: ((valor2 - 32) * 5 / 9).toFixed(2),
        unidad: '°c'
    });
});

app.get('/convert/km-to-miles/:value', (req, res) => {
    let valor3 = parseFloat(req.params.value);
    res.json({
        temperatura: (valor3 * 0.621371).toFixed(2),
        unidad: '°Millas'
    });
});

app.listen(port, () => {
    console.log("Ejercicio 1 corriendo en http://localhost:" +port);
});
    
