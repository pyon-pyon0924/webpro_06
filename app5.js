const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:10, position:"二", name:"上田希由翔", AVG:"0.243", HR:8 },
  { id:5, position:"三", name:"安田尚憲", AVG:"0.257", HR:6 },
  { id:57, position:"遊", name:"小川龍成", AVG:"0.256", HR:2 },
  { id:99, position:"一", name:"ソト", AVG:"0.221", HR:17 },
  { id:32, position:"捕", name:"佐藤都志也", AVG:"0.225", HR:18 },
  { id:6, position:"右", name:"西川史礁", AVG:"0.290", HR:8 },
  { id:1, position:"中", name:"藤原恭大", AVG:"0.253", HR:8 },
  { id:51, position:"左", name:"山口航輝", AVG:"0.277", HR:38 },
  { id:8, position:"二", name:"中村奨吾", AVG:"--", HR:"--" },
  { id:65, position:"捕", name:"寺地隆成", AVG:"0.224", HR:5 },
  { id:4, position:"遊", name:"友杉篤輝", AVG:"0.236", HR:0 },
  { id:0, position:"中", name:"髙部瑛斗", AVG:"0.229", HR:0 },
  { id:50, position:"左", name:"愛斗", AVG:"0.209", HR:1 },
  { id:"00", position:"二", name:"池田来翔", AVG:"0.222", HR:0 },
  { id:61, position:"右", name:"山本大斗", AVG:"0.201", HR:4 },
  { id:27, position:"捕", name:"田村龍弘", AVG:"0.000", HR:0 },
  { id:21, position:"投", name:"石川柊太", AVG:"0.000", HR:0 },
  { id:23, position:"左", name:"石川慎吾", AVG:"0.121", HR:1 },
  { id:39, position:"右", name:"井上広大", AVG:"0.182", HR:8 }
];


app.get("/MARINES", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('MARINES', {data: station2} );
});

// 新規登録画面
app.get("/MARINES/create", (req, res) => {
  res.render("MARINES_new");
});

// 新規登録
app.post("/MARINES", (req, res) => {
  const newData = {
    id: Number(req.body.id),
    position: req.body.position,
    name: req.body.name,
    AVG: req.body.AVG,
    HR: Number(req.body.HR)
  };

  station2.push(newData);

  res.redirect("/MARINES");
});

app.get("/MARINES/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = station2[number];

  res.render('MARINES_detail', {
    id: number,
    data: detail
  });
});

app.get("/MARINES/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = station2[number];

  res.render('MARINES_edit', {
    id: number,
    data: detail
  });
});

app.post("/MARINES/update/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!Number.isInteger(number) || number < 0 || number >= station2.length) {
    return res.status(404).send("選手が見つかりません");
  }

  station2[number].id = Number(req.body.id);
  station2[number].position = req.body.position;
  station2[number].name = req.body.name;
  station2[number].AVG = req.body.AVG;
  station2[number].HR = Number(req.body.HR);

  res.redirect("/MARINES/" + number);
});

// Delete
app.get("/MARINES/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/MARINES' );
});

// Create
app.post("/MARINES", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('MARINES', {data: station2} );
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
});

app.get("/keiyo", (req, res) => {
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;

  let newdata = { id: id, code: code, name: name };

  station.push(newdata);
  
  res.render('db1', { data: station });
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
