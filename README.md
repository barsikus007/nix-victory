# никспобеда.рф

## шаги к победе

1. `yt-dlp 4BGUpWlfFN0 --format bestaudio --output 4BGUpWlfFN0.webm`
   - `ffmpeg -i 4BGUpWlfFN0.webm -ss 7 -to 310 4BGUpWlfFN0.mp3`
2. `nix run`
   - `nix run .#serve-watch`
   - `nix run .#serve-watch-offline`
3. `nix build && rsync --verbose --archive --copy-links result/ никспобеда.рф:www/никспобеда.рф/`

### как приготовить пирог

```shell
cd static/images

nix build 'github:NixOS/branding#legacyPackages.x86_64-linux.nixos-branding.artifacts.internal.nixos-logomark-default-gradient-none'
cp ./result/* ./
rm result

wget https://raw.githubusercontent.com/NixOS/branding/4872f76c52f6c5aec7c234a6ff7dedfbfd0b4fad/package-sets/top-level/nixos-branding/nixos-branding-guide/images/cake.svg
sed -i \
  -e 's|<path fill="#FBB5A0" d="M0 0h1024v1024H0z"/>||' \
  -e 's|d="M0 0h1024v1024H0z|d="|' \
  cake.svg
```

### как стать девочкой-волшебницей

```shell
(
  set -e -o pipefail
  host='<ssh-host>'
  tmp=$(mktemp --directory)
  trap 'rm --recursive -- "$tmp"' EXIT
  download() {
    local pack=$1 initial=${1:0:1} id
    shift
    mkdir --parents "$tmp/stickers/$pack/"
    for id; do
      url="https://data.chpic.su/stickers/${initial,}/$pack/${pack}_$id.webp"
      timeout 30s ssh -T -n -o BatchMode=yes -o ControlMaster=auto -o ControlPersist=10s -S "$tmp/ssh" \
        "$host" curl --fail --silent --show-error --max-time 20 --max-filesize 1048576 "$url" |
        magick webp:- -resize 200x200 -strip -quality 85 "$tmp/stickers/$pack/$id.webp"
    done
  }
  download Madoka_Magica {001..101}
  download HomuraPack {001..107}
  download nekostickerpack218 {001..040}
  cp --recursive "$tmp/stickers/" static/
)
```
