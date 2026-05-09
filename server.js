// 引入必需的库
const express = require('express');
const cors = require('cors');

// 创建后端服务器实例
const app = express();
const PORT = 3000;

// 开启 CORS（跨域），允许你的前端网页向这个后端发送请求
app.use(cors());
// 允许后端接收 JSON 格式的数据
app.use(express.json());

// ==========================================
// 模拟数据库 (为了演示简单，我们先把数据存在内存里)
// 真正上线时，这里会连接 MySQL 或 MongoDB
// ==========================================
let db = {
  resources: { primo: 1600, mora: 50000 },
  characters: [
    { id: 'venti', name: '温迪', role: '弓 / 聚怪辅助', desc: '不明身份的吟游诗人...' },
    { id: 'jean', name: '琴', role: '单手剑 / 治疗爆发', desc: '西风骑士团代理团长...' },
    { id: 'kazuha', name: '枫原万叶', role: '单手剑 / 增伤辅助', desc: '稻妻的流浪武士...' }
  ]
};

// ==========================================
// 编写 API 接口 (前端通过这些网址来找后端要数据)
// ==========================================

// 接口 1：获取角色列表 (GET 请求)
app.get('/api/characters', (req, res) => {
  console.log("前端请求了角色列表！");
  res.json(db.characters); // 把数据库里的角色打包发给前端
});

// 接口 2：获取当前资源数量 (GET 请求)
app.get('/api/resources', (req, res) => {
  res.json(db.resources);
});

// 接口 3：增加资源 (POST 请求)
app.post('/api/resources/add', (req, res) => {
  const type = req.body.type; // 前端告诉我们要加什么 (primo 还是 mora)
  
  if (type === 'primo') {
    db.resources.primo += 160;
  } else if (type === 'mora') {
    db.resources.mora += 10000;
  }

  console.log(`资源已更新，当前原石: ${db.resources.primo}`);
  
  // 告诉前端：添加成功，并返回最新的资源数量
  res.json({ success: true, newResources: db.resources });
});

// ==========================================
// 启动服务器
// ==========================================
app.listen(PORT, () => {
  console.log(`✅ 后端服务器已启动！正在监听端口: http://localhost:${PORT}`);
});