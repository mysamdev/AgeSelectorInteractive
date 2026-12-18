FROM nginx:1.27-alpine
COPY index.html /usr/share/nginx/html/index.html
COPY src/ /usr/share/nginx/html/src/
COPY examples/ /usr/share/nginx/html/examples/
EXPOSE 80
