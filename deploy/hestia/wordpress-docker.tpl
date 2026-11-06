# Hestia nginx template: static Vite frontend + Docker WordPress backend.
# WordPress is available only through Hestia nginx; Docker binds to loopback.
server {
	listen      %ip%:%proxy_port%;
	server_name %domain_idn% %alias_idn%;
	error_log   /var/log/%web_system%/domains/%domain%.error.log error;

	include %home%/%user%/conf/web/%domain%/nginx.forcessl.conf*;

	location ~ /\.(?!well-known\/|file) {
		deny all;
		return 404;
	}

	location = /wp-admin { return 301 /wp-admin/; }
	location ^~ /wp-admin/ { proxy_pass http://127.0.0.1:3201; proxy_set_header Host $host; proxy_set_header X-Forwarded-Host $host; proxy_set_header X-Forwarded-Proto $scheme; proxy_set_header X-Real-IP $remote_addr; proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; }
	location ^~ /wp-content/ { proxy_pass http://127.0.0.1:3201; proxy_set_header Host $host; proxy_set_header X-Forwarded-Host $host; proxy_set_header X-Forwarded-Proto $scheme; }
	location ^~ /wp-includes/ { proxy_pass http://127.0.0.1:3201; proxy_set_header Host $host; proxy_set_header X-Forwarded-Host $host; proxy_set_header X-Forwarded-Proto $scheme; }
	location ^~ /wp-json/ { proxy_pass http://127.0.0.1:3201; proxy_set_header Host $host; proxy_set_header X-Forwarded-Host $host; proxy_set_header X-Forwarded-Proto $scheme; proxy_set_header X-Real-IP $remote_addr; proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; }
	location = /wp-login.php { proxy_pass http://127.0.0.1:3201; proxy_set_header Host $host; proxy_set_header X-Forwarded-Host $host; proxy_set_header X-Forwarded-Proto $scheme; proxy_set_header X-Real-IP $remote_addr; proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; }
	location = /wp-cron.php { proxy_pass http://127.0.0.1:3201; proxy_set_header Host $host; proxy_set_header X-Forwarded-Host $host; proxy_set_header X-Forwarded-Proto $scheme; }
	location = /xmlrpc.php { deny all; return 403; }

	location / {
		proxy_pass http://%ip%:%web_port%;
		location ~* ^.+\.(%proxy_extensions%)$ {
			try_files $uri @fallback;
			root %docroot%;
			access_log /var/log/%web_system%/domains/%domain%.log combined;
			access_log /var/log/%web_system%/domains/%domain%.bytes bytes;
			expires max;
		}
	}

	location @fallback { proxy_pass http://%ip%:%web_port%; }
	location /error/ { alias %home%/%user%/web/%domain%/document_errors/; }
	include %home%/%user%/conf/web/%domain%/nginx.conf_*;
}
