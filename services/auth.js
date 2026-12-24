import bcrypt from 'bcryptjs'
import { read, write } from '../db.js'
import { httpError } from '../errors.js'
import jwt from 'jsonwebtoken'

export async function register({ email, password }) {
  if (!String(email).includes('@')) throw httpError(400, 'email 格式不對')
  if (String(password ?? '').length < 8) throw httpError(400, '密碼至少 8 個字')
  if (password === email) throw httpError(400, '密碼不能和 email 相同')


  const users = await read('users')
  if (users.some((u) => u.email === email)) throw httpError(409, '這個 email 已註冊')

  const passwordHash = await bcrypt.hash(String(password), 10)
  const user = { id: crypto.randomUUID(), email, passwordHash }
  await write('users', [...users, user])
  return { id: user.id, email }
}

export async function login({ email, password }) {
  const users = await read('users')
  const user = users.find((u) => u.email === email)
  const ok = user && (await bcrypt.compare(String(password), user.passwordHash))
  if (!ok) throw httpError(401, 'email 或密碼錯誤')

  const token = jwt.sign({ sub: user.id, email }, process.env.JWT_SECRET, {
    expiresIn: '10s'
  })
  return { token }
}
