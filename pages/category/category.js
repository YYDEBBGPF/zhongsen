Page({
  data: {
    list: [
      {
        id: 'jacket',
        name: '立领拉链外套',
        points: ['舒适运动面料', '校徽位置可定制'],
        image: '/images/uniform.jpg'
      },
      {
        id: 'supply',
        name: '学校批量校服供应',
        points: ['从打样到生产', '一站式服务'],
        image: '/images/uniform-supply.jpg'
      },
      {
        id: 'styles',
        name: '校服款式展示',
        points: ['正面 / 侧面 / 背面', '春秋运动款可按需求调整'],
        image: '/images/uniform-styles.jpg'
      }
    ]
  },

  previewImage(e) {
    const src = e.currentTarget.dataset.src
    wx.previewImage({
      current: src,
      urls: this.data.list.map((item) => item.image)
    })
  }
})
