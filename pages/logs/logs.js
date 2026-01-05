// pages/logs/logs.js
const util = require('../../utils/util.js')

Page({
  data: {
    logs: []
  },
  onShow() {
    this.setData({
      logs: (wx.getStorageSync('decision_logs') || []).map(log => {
        return log
      })
    })
  },
  
  clearLogs() {
    wx.showModal({
      title: '提示',
      content: '确定要清空所有记录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.setStorageSync('decision_logs', []);
          this.setData({ logs: [] });
        }
      }
    })
  }
})