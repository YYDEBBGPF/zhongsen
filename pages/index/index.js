const cover = '/images/honor/aaa-cover.jpg'

const certs = [
  { id: 'grade', name: '企业信用等级', image: '/images/honor/credit-grade.jpg' },
  { id: 'standing', name: '企业资信等级', image: '/images/honor/credit-standing.jpg' },
  { id: 'integrity', name: '诚信经营示范', image: '/images/honor/integrity.jpg' },
  { id: 'quality-service', name: '质量服务诚信', image: '/images/honor/quality-service.jpg' },
  { id: 'contract', name: '重合同守信用', image: '/images/honor/contract.jpg' },
  { id: 'quality', name: '重质量守信用', image: '/images/honor/quality-trust.jpg' },
  { id: 'service', name: '重服务守信用', image: '/images/honor/service-trust.jpg' }
]

Page({
  data: {
    cover,
    certs,
    phones: ['13363185567', '15732827878']
  },

  callPhone(e) {
    wx.makePhoneCall({
      phoneNumber: e.currentTarget.dataset.phone
    })
  },

  previewHonor(e) {
    const src = e.currentTarget.dataset.src
    wx.previewImage({
      current: src,
      urls: [cover, ...certs.map((item) => item.image)]
    })
  }
})
