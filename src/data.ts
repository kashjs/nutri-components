export interface Member {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  memberSince: number
  tags: string[]
}

const firstNames = [
  'kash', 'maya', 'liam', 'sofia', 'noah', 'priya', 'ethan', 'ava', 'arjun', 'zoe',
  'lucas', 'nina', 'omar', 'emma', 'diego', 'chloe', 'ravi', 'isla', 'felix', 'tara',
]
const lastNames = [
  'patel', 'nguyen', 'garcia', 'smith', 'kim', 'singh', 'lopez', 'chen', 'brown', 'khan',
  'davis', 'rossi', 'sato', 'murphy', 'ali', 'costa', 'novak', 'silva', 'jones', 'park',
]
const tagPool = ['superuser', 'reviewchamp', 'newcomer', 'contributor', 'moderator', 'mentor']

export const data: Member[] = Array.from({ length: 100 }, (_, i) => {
  const id = i + 1
  const firstName = firstNames[i % firstNames.length]
  const lastName = lastNames[(i * 7 + Math.floor(i / 20)) % lastNames.length]
  const tagCount = (i % 3) + 1

  return {
    id,
    firstName,
    lastName,
    email: `${firstName}${lastName}${id}@abc.com`,
    phone: `408-${String(300 + ((i * 37) % 700)).padStart(3, '0')}-${String(1000 + ((i * 7919) % 9000)).padStart(4, '0')}`,
    memberSince: 2010 + (i % 16),
    tags: Array.from({ length: tagCount }, (_, t) => tagPool[(i + t * 2) % tagPool.length]),
  }
})
