Page({
  data: {
    list: [
      {
        id: 'jacket',
        name: '立领拉链外套',
        points: ['舒适运动面料', '校徽位置可定制'],
        image: '/images/uniform.jpg'
      }
    ]
  },

  previewImage(e) {
    const src = e.currentTarget.dataset.src
    wx.previewImage({
      current: src,
      urls: [src]
    })
  }
})
