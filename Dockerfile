# base image
FROM node:22.15.1-alpine3.20 as builder

ARG environ=stable
ARG YENV
ARG S3_ACCESS_KEY_ID
ARG S3_ACCESS_SECRET_KEY
ARG CURRENT_VERSION

WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
ENV REACT_CURRENT_VERSION=$CURRENT_VERSION

COPY package.json package-lock.json .npmrc ./
RUN npm ci

COPY . ./
RUN npm run build
RUN npm run eslint
RUN npm run stylelint
RUN if [ "$YENV" = "production" ]; then npm run deploy-static; fi

# production environment
FROM nginx:stable-alpine3.21

RUN rm /etc/nginx/conf.d/default.conf

COPY --from=builder /app/build /usr/share/nginx/html
COPY --from=builder /app/nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/nginx /nginx

RUN chmod +x /nginx/nginx.sh

EXPOSE 80
ENTRYPOINT ["/nginx/nginx.sh"]
