import test from 'node:test'
import assert from 'node:assert/strict'

function addItem(lines, restaurantId, item) {
  if (lines.some((line) => line.restaurantId !== restaurantId)) throw new Error('restaurant boundary')
  const existing=lines.find((line)=>line.item.id===item.id)
  return existing
    ? lines.map((line)=>line.item.id===item.id?{...line,quantity:line.quantity+1}:line)
    : [...lines,{restaurantId,item,quantity:1}]
}
function totals(lines, delivery) {
  const subtotal=lines.reduce((sum,line)=>sum+line.item.priceMinor*line.quantity,0)
  return { subtotal, total: subtotal+(lines.length?delivery:0) }
}
function shouldRetry(status) {
  return status===null||status===408||status===429||status>=500
}
function afterFailure(order,status) {
  if (!shouldRetry(status)) return {...order,state:'attention'}
  const attempts=order.attempts+1
  return {...order,attempts,state:attempts>=5?'attention':'queued'}
}

test('adds and increments a menu item immutably', () => {
  const item={id:'I-1',name:'Rice',priceMinor:350000}
  const first=addItem([], 'R-1', item)
  const second=addItem(first, 'R-1', item)
  assert.equal(second[0].quantity,2)
  assert.equal(first[0].quantity,1)
})
test('rejects mixed restaurant cart', () => {
  const first=addItem([], 'R-1', {id:'I-1',name:'Rice',priceMinor:350000})
  assert.throws(()=>addItem(first,'R-2',{id:'I-2',name:'Soup',priceMinor:250000}))
})
test('calculates totals', () => {
  assert.deepEqual(totals([{restaurantId:'R-1',item:{id:'I-1',priceMinor:350000},quantity:2}],150000),{subtotal:700000,total:850000})
})
test('retries transient failures and not validation failures', () => {
  assert.equal(shouldRetry(503),true)
  assert.equal(shouldRetry(null),true)
  assert.equal(shouldRetry(400),false)
})
test('moves repeated failures to attention', () => {
  const order={attempts:4,state:'queued'}
  assert.equal(afterFailure(order,503).state,'attention')
})
