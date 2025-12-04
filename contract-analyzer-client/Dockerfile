#Build Project Stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN yarn install

COPY . .

# Build Vite for production
RUN yarn run build


#Create Nginx Server Stage
FROM nginx:1.27-alpine

# Copy the Vite build output to Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# React Routing Support
COPY <<EOF /etc/nginx/conf.d/default.conf
server {
    listen       80;
    server_name  _;

    root   /usr/share/nginx/html;
    index  index.html index.htm;

    location / {
        try_files \$uri /index.html;
    }

    error_page   500 502 503 504  /50x.html;
    location = /50x.html {
        root   /usr/share/nginx/html;
    }
}
EOF

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
