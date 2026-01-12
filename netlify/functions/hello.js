exports.handler = async (event, context) => {
  const timestamp = new Date().toISOString();
  const method = event.httpMethod;
  const name = event.queryStringParameters?.name || "Guest";
  
  console.log(`Function invoked at ${timestamp} by ${name}`);
  
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      message: `Hello from serverless, ${name}!`,
      task: "Task 5 - Serverless Function Deployment",
      timestamp: timestamp,
      method: method,
      info: "This function runs on-demand without a dedicated server!"
    })
  };
};
