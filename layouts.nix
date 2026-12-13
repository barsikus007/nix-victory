{ lib, config, ... }:
let
  inherit (config.website) metadata;
  inherit (config.website.layouts) partials;

  inherit (lib.tags)
    html
    head
    body
    div
    footer
    h1
    h3
    p
    a
    meta
    script
    title
    link
    img
    br
    ;
  inherit (lib)
    attrs
    mkAttr
    ;
  titleTag = title;
in
{
  config = {
    website.layouts = {
      base =
        { content, title, ... }:
        let
          pageTitle = if title != null then "${title} - ${metadata.title}" else metadata.title;
        in
        "<!DOCTYPE html>\n"
        + (html
          [ (attrs.lang metadata.lang) ]
          [
            (head
              [ ]
              [
                (meta [ (attrs.charset "UTF-8") ])
                (meta [
                  (attrs.name "viewport")
                  (attrs.content "width=device-width, initial-scale=1.0")
                ])
                (titleTag pageTitle)
                (link [
                  (attrs.rel "icon")
                  (attrs.href "https://www.nix.ru/favicon.svg")
                  (attrs.type "image/svg+xml")
                ])
                (link [
                  (attrs.rel "stylesheet")
                  (attrs.href "/css/style.css")
                ])
                (script [ (attrs.src "/js/counter.js") (mkAttr "defer" "") ] [ ])
                (script [ (attrs.src "/js/anime.js") (mkAttr "defer" "") ] [ ])
              ]
            )
            (body
              [ ]
              [
                (h1 [ ] [ metadata.title ])
                (div [ (attrs.class "container") ] [ content ])
                (footer
                  [ ]
                  [
                    (p
                      [ ]
                      [
                        "Derived and built with"
                        (a [ (attrs.href "https://github.com/arnarg/nixtml") ] [ "nixtml" ])
                        "at"
                        (a [ (attrs.href "https://github.com/barsikus007/nix-victory") ] [ "GitHub" ])
                      ]
                    )
                  ]
                )
              ]
            )
          ]
        );

      home = _: [
        (div [ (attrs.class "status") ] [ "❄️ПРЕДОПРЕДЕЛЕНА❄️" ])
        (br [ ])
        (partials.reasons {
          reasonsList = [
            [ "❄️ НИКС это ❓" ]
            [ "🔬 предметно-специфический ✅" ]
            [ "💦 чисто функциональный λ" ]
            [ "💤 лениво оцениваемый 💯" ]
            [ "🔈 динамически типизированный 🗃️" ]
            [ "👅 язык программирования 👩‍💻" ]
            [
              (a
                [ (attrs.href "https://www.nix.ru/computer_hardware_news/hardware_news_viewer.html?id=160934") ]
                [ "💻 Компьютерный Супермаркет 🛒" ]
              )
            ]
          ];
        })
        (partials.counter { })
        (a
          [ (attrs.href "https://en.wikipedia.org/wiki/Trinity") ]
          [
            (img [
              (attrs.class "nix-trinity")
              (attrs.src "/images/nix-trinity.svg")
              (attrs.alt "Алтарь триединому Никсу 🙏❄️")
            ])
          ]
        )
        (h3 [ ] [ "NixOS — объявлено размножение отклонений!" ])
        (partials.memes {
          memesList = [
            "/images/nixos_furry.gif"
            "/images/durka_ebat.gif"
            "/images/my-beloved.gif"
            "/images/chart.jpg"
            "/images/nixiki.jpg"
            "/images/docker.jpg"
            "/images/zfs-linux-crop.png"
            "/images/friend.jpg"
            "/images/path.jpg"
            "/images/chad.jpg"
            "/images/koldun.jpg"
            "/images/arch-victory.jpg"
            "/images/chad2.jpg"
            "/images/stockings.jpg"
            "/images/stockings-truth.png"
            "/images/penguin-tip.jpg"
            "/images/safety.png"
            "/images/wojak.png"
            "/images/nixmaxxer.png"
            "/images/nix-user.jpg"
            {
              element = a [ (attrs.href "https://nixos.com") ] [
                (img [
                  (attrs.src "/images/visit-nixos-com.png")
                  (attrs.alt "nixos.com is a porn site #179")
                ])
              ];
            }
            {
              element =
                a
                  [
                    (attrs.href "https://github.com/NixOS/moderation/commit/e9d67b7efa03e6e9bc0bf2d03c6344d60c103395#commitcomment-132678029")
                  ]
                  [
                    (img [
                      (attrs.src "/images/vegan.jpg")
                    ])
                  ];
            }
            {
              #? https://github.com/NixOS/branding/blob/4872f76c52f6c5aec7c234a6ff7dedfbfd0b4fad/package-sets/top-level/nixos-branding/nixos-branding-guide/nixos-branding-guide.typ#L852
              element =
                a
                  [
                    (attrs.class "meme-cake")
                    (attrs.href "https://brand.nixos.org/documents/nixos-branding-guide.pdf#page=26")
                  ]
                  [
                    (p [ ] [ "Do not place the logo on a cake." ])
                    (div
                      [ (mkAttr "style" "position: relative; display: inline-block;") ]
                      [
                        (img [
                          (attrs.src "/images/cake.svg")
                          (mkAttr "style" "height: 300px; display: block;")
                        ])
                        (div
                          [
                            (mkAttr "style" "position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;")
                          ]
                          [
                            (img [
                              (attrs.src "/images/nixos-logomark-default-gradient-none.svg")
                              (mkAttr "style" "height: 20%; transform: scaleY(0.85) translateY(-107%);")
                            ])
                          ]
                        )
                      ]
                    )
                  ];
            }
            "/images/cake-irl.jpg"
          ];
        })
        (div
          [ (attrs.class "yandex-mirror") ]
          [
            (a
              [ (attrs.href "https://mirror.yandex.ru/nixos") ]
              [
                (img [
                  (attrs.src "https://raw.githubusercontent.com/vasiliyaltunin/ru.mirror.yandex/eeb922eb1966b84f4cde28c09b8a1a7efe4eb35b/src/yandex-logo-mirror.svg")
                  (attrs.alt "Yandex Mirror")
                  (mkAttr "style" "height: 150px;")
                ])
              ]
            )
          ]
        )
        (partials.animeButton { })
      ];

      page =
        { content, ... }:
        [
          content
        ];
      partials = import ./partials.nix { inherit lib; };
    };
  };
}
