# === 1. BUILD STAGE ===
FROM node:18-alpine AS builder

WORKDIR /app

# package.json va lock faylni alohida copy qilish cache uchun
COPY package*.json ./

# dependencies ni o'rnatish (prod va build uchun)
RUN npm install

# kodni copy qilamiz
COPY . .

# production uchun build
RUN npm run build

# === 2. RUN STAGE ===
FROM node:18-alpine AS runner

WORKDIR /app

# faqat kerakli fayllarni ko'chiramiz
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Port
EXPOSE 3000

# production mode
ENV NODE_ENV=production

# start buyrug'i
CMD ["npm", "start"]
