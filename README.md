# ishod2_4
git clone https://github.com/polsa3/ishod2_4.git
npm init quasar
quasar new page ZbrojPage
{ path: 'zbroj', component: () => import('@/pages/ZbrojPage.vue') }
npm install express cors body-parser
URL: localhost:3000/pozdrav -> POST JSON key=ime value=Sara ispisuje "Pozdrav Sara", 200 OK
URL: localhost:300/pozdrav/Sara -> GET ispisuje "Još jedan pozdrav Sara", 200 OK