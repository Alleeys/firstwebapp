const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=UTF-8" });

  res.end(`
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Christmas Greeting</title>
    <style>
      body {
        margin: 0;
        background: linear-gradient(to bottom, #0f2027, #203a43, #2c5364);
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        font-family: 'Times New Roman', serif;
      }

      .card {
        background: white;
        padding: 50px 60px;
        border-radius: 25px;
        border: 6px solid black;
        width: 750px;
        text-align: center;
        box-shadow: 0 15px 40px rgba(0,0,0,0.4);
      }

      .welcome {
        font-size: 28px;
        letter-spacing: 2px;
        margin-bottom: 20px;
      }

      .title {
        font-size: 64px;
        font-weight: bold;
        margin: 10px 0 20px;
      }

      .info {
        font-size: 20px;
        margin-top: 10px;
        line-height: 1.6;
      }

      .quote {
        margin-top: 20px;
        font-style: italic;
        font-size: 18px;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="welcome">NICE TO SEE YOU HERE!!!</div>

      <div class="title">Merry Christmas!</div>

      <div class="info">
        from Allysa Mae Mangubos<br>
        BSIT 4101
      </div>

      <div class="quote">"Progress, not Perfection"</div>
    </div>
  </body>
  </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
