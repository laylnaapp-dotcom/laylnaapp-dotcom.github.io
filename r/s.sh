#!/usr/bin/env bash
# تجهيز سيرفر ليلنا عشان ينفّذ شغل جيت هاب (مؤقت، بيتمسح بعد الاستخدام)
set -e
T="$1"
[ -z "$T" ] && { echo "لازم الكود: curl -s https://laylna.com/r/s.sh | bash -s CODE"; exit 1; }
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq git curl tar unzip zip jq ca-certificates >/dev/null
# ذاكرة احتياطية عشان خدمة الصوت ما تتأثرش
if ! swapon --show | grep -q . ; then
  fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap -q /swapfile && swapon /swapfile
  grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi
id -u runner >/dev/null 2>&1 || useradd -m -s /bin/bash runner
V=$(curl -fsSL https://api.github.com/repos/actions/runner/releases/latest | jq -r .tag_name | tr -d v)
mkdir -p /opt/arunner && cd /opt/arunner
if [ ! -f config.sh ]; then
  curl -fsSL -o r.tgz "https://github.com/actions/runner/releases/download/v$V/actions-runner-linux-x64-$V.tar.gz"
  tar xzf r.tgz && rm -f r.tgz
fi
./bin/installdependencies.sh >/dev/null 2>&1 || true
chown -R runner:runner /opt/arunner
sudo -u runner ./config.sh --unattended --replace --url https://github.com/laylna-app/laylna \
  --token "$T" --name laylna-voice --labels laylna --work _w
./svc.sh install runner
S=$(ls /etc/systemd/system | grep -m1 '^actions.runner.*\.service$')
mkdir -p "/etc/systemd/system/$S.d"
printf '[Service]\nNice=10\nCPUQuota=130%%\nMemoryMax=2600M\nIOSchedulingClass=idle\n' > "/etc/systemd/system/$S.d/limit.conf"
systemctl daemon-reload
./svc.sh start
sleep 3
systemctl is-active "$S" && echo "تمام: السيرفر بقى جاهز"
