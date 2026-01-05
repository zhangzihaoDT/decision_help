// pages/index/index.js
const util = require('../../utils/util.js')

Page({
  data: {
    currentStep: 0, // 0: Input, 1: Card1, 2: Card2, 3: Card3, 4: Result
    scenario: '',
    card1: { q1: null, q2: null }, // q1: 能不能回滚, q2: 不做会不会变好
    card2: { q1: null, q2: null }, // q1: 是因为焦虑/比较/建议吗, q2: 没人知道还会做吗
    card3: { q1: null, q2: null }, // q1: 最坏结果清楚吗, q2: 最坏结果不可逆吗
    result: null
  },

  onLoad() {
    // Check for existing unfinished decision? No, keep it simple for MVP.
  },

  inputScenario(e) {
    this.setData({ scenario: e.detail.value })
  },

  start() {
    if (!this.data.scenario.trim()) {
      wx.showToast({ title: '请描述您的决策场景', icon: 'none' });
      return;
    }
    this.setData({ currentStep: 1 });
  },

  selectOption(e) {
    const { card, question, value } = e.currentTarget.dataset;
    // value is boolean
    this.setData({
      [`card${card}.${question}`]: value
    });
  },

  submitCard1() {
    const { q1, q2 } = this.data.card1;
    if (q1 === null || q2 === null) {
      wx.showToast({ title: '请回答所有问题', icon: 'none' });
      return;
    }

    // Logic 1: 能回滚(True) + 不会变好(False) -> 现在就动
    if (q1 === true && q2 === false) {
      this.setResult('现在就动', 'green', '最小可回滚动作');
      return;
    }

    // Logic 2: 不能回滚(False) + 会变好(True) -> 先不动
    if (q1 === false && q2 === true) {
      this.setResult('先不动', 'yellow', '情况会自然变好');
      return;
    }

    // Else -> Card 2
    this.setData({ currentStep: 2 });
  },

  submitCard2() {
    const { q1, q2 } = this.data.card2;
    if (q1 === null || q2 === null) {
      wx.showToast({ title: '请回答所有问题', icon: 'none' });
      return;
    }

    // Logic: 被推着(True) + 自己不会主动做(False) -> 立刻停
    if (q1 === true && q2 === false) {
      this.setResult('立刻停', 'red', '不要被焦虑驱动');
      return;
    }

    // Else -> Card 3
    this.setData({ currentStep: 3 });
  },

  submitCard3() {
    const { q1, q2 } = this.data.card3;
    if (q1 === null || q2 === null) {
      wx.showToast({ title: '请回答所有问题', icon: 'none' });
      return;
    }

    // Logic: 不清楚(False) OR 不可逆(True) -> 不要做
    if (q1 === false || q2 === true) {
      this.setResult('不要做', 'red', '风险不可控');
      return;
    }

    // Logic: 清楚(True) + 可承受(Implied by not irreversible) -> 限定范围去做
    // Note: If we are here, q1 is True AND q2 is False.
    this.setResult('限定范围去做', 'green', '给行动加一个止损条件');
  },

  setResult(action, color, reason) {
    const result = { action, color, reason };
    this.setData({
      currentStep: 4,
      result
    });
    this.saveLog(result);
  },

  saveLog(result) {
    const log = {
      timestamp: Date.now(),
      timeFormatted: util.formatTime(new Date()),
      scenario: this.data.scenario,
      card1: this.data.card1,
      card2: this.data.card2,
      card3: this.data.card3,
      result: result
    };
    
    const logs = wx.getStorageSync('decision_logs') || [];
    logs.unshift(log);
    wx.setStorageSync('decision_logs', logs);
  },

  restart() {
    this.setData({
      currentStep: 0,
      scenario: '',
      card1: { q1: null, q2: null },
      card2: { q1: null, q2: null },
      card3: { q1: null, q2: null },
      result: null
    });
  },
  
  viewLogs() {
    wx.navigateTo({
      url: '/pages/logs/logs',
    })
  }
})