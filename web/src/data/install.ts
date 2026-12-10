import manifest from '../../../deploy/standalone/version.json';

const archive = `democracyroutes-standalone-${manifest.bundle_version}.zip`;
const archiveUrl = `https://democracyroutes.com/install/${archive}`;

export const dockerCommands = {
  ubuntu: `sudo apt update
sudo apt install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "\${UBUNTU_CODENAME:-$VERSION_CODENAME}")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin`,
  debian: `sudo apt update
sudo apt install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/debian
Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin`,
  verify: `docker --version
docker compose version`,
};

export const applicationCommands = [
  `sudo apt update
sudo apt install ca-certificates curl unzip
mkdir -p democracyroutes
cd democracyroutes
curl -fsSLO ${archiveUrl}
curl -fsSLO ${archiveUrl}.sha256
sha256sum -c ${archive}.sha256
unzip ${archive}
cd democracyroutes-standalone-${manifest.bundle_version}`,
  `cp .env.example .env
chmod 600 .env
openssl rand -hex 32`,
  `docker compose config
docker compose pull
docker compose up -d
docker compose ps`,
  `sh bin/create-citizens-admin.sh`,
];
