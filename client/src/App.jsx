
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #080812;
  color: white;
  font-family: Arial, sans-serif;
}

.app {
  min-height: 100vh;
  background:
    radial-gradient(ellipse at 50% 20%, #302060 0%, transparent 50%),
    #080812;
  overflow: hidden;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 8%;
  border-bottom: 1px solid #ffffff15;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #bd8cff;
  font-weight: bold;
  font-size: 21px;
}

.status {
  color: #a58bff;
  font-size: 12px;
  letter-spacing: 2px;
}

.hero {
  max-width: 850px;
  margin: 90px auto;
  padding: 20px;
  text-align: center;
}

.tag {
  display: inline-flex;
  gap: 8px;
  color: #c49aff;
  border: 1px solid #9560ff66;
  padding: 10px 18px;
  border-radius: 30px;
  font-size: 12px;
}

h1 {
  font-size: clamp(42px, 8vw, 75px);
  margin: 30px 0 20px;
  font-weight: 900;
}

h1 span {
  display: block;
  background: linear-gradient(90deg, #a36bff, #50d9ff);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.hero > p {
  color: #aaa8bd;
  line-height: 1.8;
}

.generator {
  margin-top: 50px;
  padding: 30px;
  border: 1px solid #9b72ff55;
  border-radius: 24px;
  background: #151326cc;
  box-shadow: 0 0 50px #7845ff20;
  text-align: left;
}

.generator h2 {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 22px;
  color: #d2baff;
}

textarea {
  width: 100%;
  height: 140px;
  resize: vertical;
  padding: 18px;
  border: 1px solid #51436f;
  border-radius: 14px;
  outline: none;
  background: #0b0a17;
  color: white;
  font-size: 15px;
}

textarea:focus {
  border-color: #a36bff;
}

button {
  width: 100%;
  margin-top: 20px;
  padding: 17px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(90deg, #874bff, #328cff);
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  transition: .3s;
}

button:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 25px #874bff88;
}

button:disabled {
  opacity: .6;
  cursor: wait;
}

.error {
  color: #ff8585;
  margin-top: 15px;
}

.result {
  margin-top: 25px;
}

.result h3 {
  margin-bottom: 15px;
}

.result video {
  width: 100%;
  border-radius: 14px;
}

.result a {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 15px;
  color: #c5a4ff;
  text-decoration: none;
}

.spin {
  animation: rotate 1s linear infinite;
}

@keyframes rotate {
  to { transform: rotate(360deg); }
}

footer {
  text-align: center;
  padding: 30px;
  color: #77718e;
  font-size: 12px;
}

@media (max-width: 600px) {
  .hero {
    margin: 45px auto;
  }

  .generator {
    padding: 20px;
  }

  .navbar {
    padding: 20px;
  }
}
