# Serve the prebuilt Angular app.
# Build on the host first with:  npm run build -- --configuration production
# This avoids installing node_modules inside Docker (handy on restricted networks).
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY dist/ticketing-angular/browser /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
