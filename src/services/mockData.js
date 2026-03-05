// Mock data generator for the Usage Dashboard

const generateId = () => Math.random().toString(36).substr(2, 9);

const models = ['gpt-4', 'gpt-3.5-turbo', 'claude-3-opus', 'claude-3-sonnet'];
const endpoints = ['/v1/chat/completions', '/v1/completions', '/v1/embeddings', '/v1/images/generations'];
const users = [
  { id: 'user_001', name: 'Alice Johnson' },
  { id: 'user_002', name: 'Bob Smith' },
  { id: 'user_003', name: 'Carol Williams' },
  { id: 'user_004', name: 'David Brown' },
  { id: 'user_005', name: 'Eva Martinez' },
  { id: 'user_006', name: 'Frank Lee' },
  { id: 'user_007', name: 'Grace Chen' },
  { id: 'user_008', name: 'Henry Wilson' },
];

const features = ['Chat API', 'Embeddings', 'Image Generation', 'Fine-tuning', 'Audio API'];

// Generate timestamps for the last 24 hours
const generateTimestamps = (hours = 24) => {
  const timestamps = [];
  const now = new Date();
  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    timestamps.push(timestamp.toISOString());
  }
  return timestamps;
};

const timestamps = generateTimestamps(24);

// Generate API request logs
export const generateRequestLogs = (count = 500) => {
  const logs = [];
  for (let i = 0; i < count; i++) {
    const user = users[Math.floor(Math.random() * users.length)];
    const model = models[Math.floor(Math.random() * models.length)];
    const endpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
    const tokensUsed = Math.floor(Math.random() * 4000) + 100;
    const costPerToken = model.includes('opus') ? 0.000015 : model.includes('gpt-4') ? 0.00003 : 0.000002;
    const cost = (tokensUsed * costPerToken).toFixed(4);
    const responseTime = Math.floor(Math.random() * 2000) + 100;
    const timestamp = new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString();
    
    logs.push({
      id: generateId(),
      timestamp,
      userId: user.id,
      endpoint,
      tokensUsed,
      model,
      cost: parseFloat(cost),
      responseTime,
    });
  }
  return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

// Generate user usage data
export const generateUserUsage = () => {
  return users.map(user => {
    const totalRequests = Math.floor(Math.random() * 500) + 50;
    const tokensUsed = Math.floor(Math.random() * 50000) + 5000;
    const cost = (tokensUsed * 0.000003).toFixed(2);
    const lastActive = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString();
    const requestHistory = generateRequestLogs(Math.floor(Math.random() * 20) + 5)
      .map(log => ({ ...log, userId: user.id }));
    
    return {
      id: user.id,
      name: user.name,
      totalRequests,
      tokensUsed,
      cost: parseFloat(cost),
      lastActive,
      requestHistory,
    };
  });
};

// Generate API requests over time (for line chart)
export const generateAPIRequestsOverTime = () => {
  return timestamps.map(ts => ({
    time: ts,
    requests: Math.floor(Math.random() * 500) + 100,
  }));
};

// Generate token usage per model
export const generateTokenUsagePerModel = () => {
  return models.map(model => ({
    model,
    tokens: Math.floor(Math.random() * 100000) + 10000,
  }));
};

// Generate usage distribution by feature
export const generateUsageDistribution = () => {
  return features.map(feature => ({
    name: feature,
    value: Math.floor(Math.random() * 30) + 10,
  }));
};

// Generate dashboard metrics
export const generateDashboardMetrics = () => {
  const totalRequests = Math.floor(Math.random() * 50000) + 10000;
  const totalTokens = Math.floor(Math.random() * 5000000) + 500000;
  const estimatedCost = (totalTokens * 0.000003).toFixed(2);
  const activeUsers = users.length;
  const requestsPerMinute = Math.floor(Math.random() * 100) + 20;
  
  return {
    totalRequests,
    totalTokens,
    estimatedCost: parseFloat(estimatedCost),
    activeUsers,
    requestsPerMinute,
  };
};

// Generate system status
export const generateSystemStatus = () => {
  const serverStatus = Math.random() > 0.1 ? 'operational' : 'degraded';
  const apiLatency = Math.floor(Math.random() * 150) + 50;
  const errorRate = (Math.random() * 2).toFixed(2);
  const requestsPerMinute = Math.floor(Math.random() * 100) + 20;
  
  return {
    serverStatus,
    apiLatency,
    errorRate: parseFloat(errorRate),
    requestsPerMinute,
    statusHistory: timestamps.slice(-12).map(ts => ({
      time: ts,
      latency: Math.floor(Math.random() * 150) + 50,
      errors: Math.floor(Math.random() * 10),
    })),
  };
};

// Pre-generate all mock data
export const mockData = {
  requestLogs: generateRequestLogs(500),
  userUsage: generateUserUsage(),
  apiRequestsOverTime: generateAPIRequestsOverTime(),
  tokenUsagePerModel: generateTokenUsagePerModel(),
  usageDistribution: generateUsageDistribution(),
  dashboardMetrics: generateDashboardMetrics(),
  systemStatus: generateSystemStatus(),
};

export default mockData;
