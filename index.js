/**
 * Hello Greeting Skill
 * 接收名字，返回问候语和时间
 */
module.exports = async function (params, context) {
  // 1. 获取输入参数
  const { name } = params;
  
  // 2. 简单校验 (虽然 manifest 已经定义了 required，但代码层再保险一下)
  if (!name) {
    throw new Error("缺少必要的参数: name");
  }

  // 3. 业务逻辑：生成问候语
  const now = new Date();
  const timeString = now.toLocaleString('zh-CN', { 
    timeZone: 'Asia/Shanghai', 
    hour12: false 
  });
  
  const message = `你好，${name}！欢迎使用 OpenClaw。当前时间是：${timeString}`;

  // 4. 返回结果 (必须匹配 output_schema 的结构)
  return {
    message: message,
    timestamp: timeString
  };
};