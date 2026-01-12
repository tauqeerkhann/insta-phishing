# ============================================
# Instagram Phishing Simulation - Dockerfile
# FOR EDUCATIONAL PURPOSES ONLY
# ============================================

# Base image: PHP 8.1 with Apache
FROM php:8.1-apache

# ============================================
# METADATA & LABELS
# ============================================

LABEL maintainer="Security Education Team"
LABEL version="1.0.0"
LABEL description="Instagram Phishing Simulation for Security Awareness"
LABEL educational="true"
LABEL purpose="Security awareness training only"

# ============================================
# SYSTEM DEPENDENCIES
# ============================================

RUN apt-get update && apt-get install -y \
    # Basic tools
    curl \
    wget \
    git \
    unzip \
    nano \
    # PHP extensions dependencies
    libzip-dev \
    libpng-dev \
    libjpeg-dev \
    libfreetype6-dev \
    libonig-dev \
    libxml2-dev \
    # SSL tools
    openssl \
    ca-certificates \
    # Clean up
    && rm -rf /var/lib/apt/lists/*

# ============================================
# PHP EXTENSIONS
# ============================================

# Install and configure PHP extensions
RUN docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) \
        gd \
        zip \
        mbstring \
        exif \
        pcntl \
        bcmath \
        mysqli \
        pdo_mysql \
        opcache

# ============================================
# APACHE CONFIGURATION
# ============================================

# Enable Apache modules
RUN a2enmod rewrite headers expires deflate

# Custom Apache configuration
COPY apache-config.conf /etc/apache2/sites-available/000-default.conf

# Set Apache environment variables
ENV APACHE_RUN_USER=www-data
ENV APACHE_RUN_GROUP=www-data
ENV APACHE_LOG_DIR=/var/log/apache2
ENV APACHE_PID_FILE=/var/run/apache2/apache2.pid
ENV APACHE_RUN_DIR=/var/run/apache2
ENV APACHE_LOCK_DIR=/var/lock/apache2

# ============================================
# APPLICATION SETUP
# ============================================

# Set working directory
WORKDIR /var/www/html

# Copy application files
COPY . .

# ============================================
# FILE PERMISSIONS
# ============================================

# Set proper permissions
RUN chown -R www-data:www-data /var/www/html \
    && chmod -R 755 /var/www/html \
    # Specific file permissions
    && chmod 666 credentials.txt \
    && chmod 666 access_log.txt \
    && chmod 666 visits.log \
    && chmod 666 php_errors.log \
    && chmod 644 .htaccess \
    && chmod 644 index.php \
    && chmod 644 login.php \
    && chmod 644 process.php \
    && chmod 644 admin.php \
    && chmod 644 config.php \
    && chmod 644 style.css \
    && chmod 644 script.js

# ============================================
# PHP CONFIGURATION
# ============================================

# Custom PHP configuration
RUN echo "upload_max_filesize = 10M" >> /usr/local/etc/php/conf.d/uploads.ini \
    && echo "post_max_size = 10M" >> /usr/local/etc/php/conf.d/uploads.ini \
    && echo "memory_limit = 256M" >> /usr/local/etc/php/conf.d/memory.ini \
    && echo "max_execution_time = 300" >> /usr/local/etc/php/conf.d/timeout.ini \
    && echo "max_input_time = 300" >> /usr/local/etc/php/conf.d/timeout.ini \
    && echo "display_errors = Off" >> /usr/local/etc/php/conf.d/errors.ini \
    && echo "display_startup_errors = Off" >> /usr/local/etc/php/conf.d/errors.ini \
    && echo "log_errors = On" >> /usr/local/etc/php/conf.d/errors.ini \
    && echo "error_log = /var/www/html/php_errors.log" >> /usr/local/etc/php/conf.d/errors.ini \
    && echo "session.cookie_httponly = 1" >> /usr/local/etc/php/conf.d/session.ini \
    && echo "session.cookie_secure = 0" >> /usr/local/etc/php/conf.d/session.ini \
    && echo "session.use_strict_mode = 1" >> /usr/local/etc/php/conf.d/session.ini \
    && echo "session.cookie_samesite = Strict" >> /usr/local/etc/php/conf.d/session.ini

# ============================================
# SECURITY HARDENING
# ============================================

# Remove default Apache files
RUN rm -f /var/www/html/index.html

# Create necessary directories
RUN mkdir -p /var/www/html/logs \
    && mkdir -p /var/www/html/data \
    && chown www-data:www-data /var/www/html/logs \
    && chown www-data:www-data /var/www/html/data

# Create initial data files if they don't exist
RUN touch /var/www/html/credentials.txt \
    && touch /var/www/html/access_log.txt \
    && touch /var/www/html/visits.log \
    && touch /var/www/html/php_errors.log

# ============================================
# HEALTH CHECK
# ============================================

# Health check endpoint
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost/ || exit 1

# ============================================
# ENVIRONMENT VARIABLES
# ============================================

# Application environment
ENV APP_ENV=production
ENV APP_DEBUG=false
ENV APP_URL=http://localhost
ENV ADMIN_USERNAME=admin
ENV ADMIN_PASSWORD=khan123

# PHP environment
ENV PHP_MEMORY_LIMIT=256M
ENV PHP_UPLOAD_MAX_FILESIZE=10M
ENV PHP_POST_MAX_SIZE=10M

# ============================================
# EXPOSE PORTS
# ============================================

# Expose port 80 for HTTP
EXPOSE 80

# ============================================
# STARTUP COMMAND
# ============================================

# Start Apache in foreground
CMD ["apache2-foreground"]

# ============================================
# BUILD ARGUMENTS (Optional)
# ============================================

# ARG BUILD_DATE
# ARG VERSION
# ARG VCS_REF

# LABEL org.label-schema.build-date=$BUILD_DATE
# LABEL org.label-schema.name="Instagram Phishing Simulation"
# LABEL org.label-schema.description="Educational phishing simulation for security awareness"
# LABEL org.label-schema.url="https://github.com/yourusername/instagram-phishing-sim"
# LABEL org.label-schema.vcs-ref=$VCS_REF
# LABEL org.label-schema.vcs-url="https://github.com/yourusername/instagram-phishing-sim"
# LABEL org.label-schema.vendor="Security Education"
# LABEL org.label-schema.schema-version="1.0"