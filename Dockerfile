# Imagen base antigua a propósito: Snyk Container debe reportar
# vulnerabilidades del sistema operativo y sugerir una base más nueva.
FROM node:14.15.0

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
