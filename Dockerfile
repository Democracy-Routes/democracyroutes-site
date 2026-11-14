FROM php:8.3-apache-bookworm

ARG GRAV_VERSION=2.0.11
# Verify the download hasn't been tampered with in transit or at the mirror.
# Update alongside GRAV_VERSION: sha256sum of the grav-admin zip for that release.
# Pulled from the GitHub release rather than getgrav.org/download, which only
# serves `latest` and now 404s on a pinned version. Same artifact, same digest.
ARG GRAV_SHA256=c5538943b96e73eaf5ada4b4a898f25fb07ad84c617f7617d11855857fa5079c

# Grav's bundled robots.txt is deleted below: Apache serves an existing file
# before handing the request to Grav, so it would shadow the robots page whose
# policy follows the theme's "Allow search engines" option.
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        curl \
        libcurl4-openssl-dev \
        libfreetype6-dev \
        libicu-dev \
        libjpeg62-turbo-dev \
        libonig-dev \
        libpng-dev \
        libwebp-dev \
        libxml2-dev \
        libzip-dev \
        unzip \
    && docker-php-ext-configure gd --with-freetype --with-jpeg --with-webp \
    && docker-php-ext-install -j"$(nproc)" curl gd intl mbstring opcache xml zip \
    && a2enmod rewrite headers expires deflate remoteip \
    && curl -fsSL "https://github.com/getgrav/grav/releases/download/${GRAV_VERSION}/grav-admin-v${GRAV_VERSION}.zip" -o /tmp/grav.zip \
    && echo "${GRAV_SHA256}  /tmp/grav.zip" | sha256sum -c - \
    && unzip -q /tmp/grav.zip -d /tmp/grav \
    && rm -rf /var/www/html/* \
    && cp -a /tmp/grav/grav-admin/. /var/www/html/ \
    && rm -f /var/www/html/robots.txt \
    && rm -rf /tmp/grav /tmp/grav.zip /var/lib/apt/lists/* \
    && chown -R www-data:www-data /var/www/html

COPY docker/apache-site.conf /etc/apache2/sites-available/000-default.conf
COPY docker/hardening.conf /etc/apache2/conf-enabled/zz-hardening.conf
COPY docker/php-production.ini /usr/local/etc/php/conf.d/zz-democracyroutes.ini

WORKDIR /var/www/html

EXPOSE 80

# Baked into the image so `docker run` (outside compose) is also health-monitored.
HEALTHCHECK --interval=30s --timeout=5s --start-period=45s --retries=5 \
    CMD curl -fsS http://127.0.0.1/ || exit 1
