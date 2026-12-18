import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "lensabebas-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.4",
    "resolved": "0.3.4"
  },
  "model": "gallery",
  "theme": "default",
  "colorTheme": "gum",
  "site": {
    "name": "lensabebas.com",
    "locale": "id",
    "tagline": "Kumpulan karya foto perjalanan, potret, dan alam yang direkam dengan bebas dan jujur.",
    "seo": {
      "title": "Lensa Bebas — Fotografi Perjalanan, Potret & Alam",
      "description": "Portofolio fotografi lepas Dewi Lestari: perjalanan, potret, dan alam. Lihat galeri karya dan hubungi studio Lensa Bebas untuk kolaborasi.",
      "keywords": [
        "fotografi",
        "fotografer lepas",
        "foto perjalanan",
        "foto potret",
        "foto alam",
        "galeri foto",
        "Lensa Bebas",
        "Dewi Lestari"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "label": "Beranda",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "lensabebas.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Galeri",
                "href": "/galeri"
              },
              {
                "label": "Detail",
                "href": "/galeri/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "section#hero": {
          "content": {
            "p.eyebrow": {
              "content": "Fotografer Lepas · Perjalanan, Potret, Alam"
            },
            "h1.title": {
              "content": "Bebas melihat, jujur merekam"
            },
            "p.description": {
              "content": "Lensa Bebas adalah ruang karya Dewi Lestari, fotografer lepas yang menangkap perjalanan, wajah manusia, dan alam apa adanya. Tanpa banyak aturan, hanya kepekaan pada momen yang tidak pernah terulang."
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": ""
              }
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "/galeri"
                  },
                  "content": "Jelajahi Galeri"
                }
              }
            }
          }
        },
        "section#stats": {
          "content": {
            "p.eyebrow": {
              "content": "Sekilas Lensa Bebas"
            },
            "div#stats": {
              "content": [
                {
                  "article.item": {
                    "content": {
                      "strong.rating": {
                        "content": "120+"
                      },
                      "span.description": {
                        "content": "Karya foto terpilih yang dipamerkan di galeri"
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "strong.rating": {
                        "content": "3"
                      },
                      "span.description": {
                        "content": "Fokus utama: perjalanan, potret, dan alam"
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "strong.rating": {
                        "content": "1:1"
                      },
                      "span.description": {
                        "content": "Setiap sesi dimulai dari obrolan, bukan dari daftar bidikan"
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "strong.rating": {
                        "content": "100%"
                      },
                      "span.description": {
                        "content": "Penyerahan foto disertai kesepakatan hak pakai yang jelas"
                      }
                    }
                  }
                }
              ]
            }
          }
        },
        "section#benefits": {
          "content": {
            "p.eyebrow": {
              "content": "Cara Bekerja"
            },
            "div#benefits": {
              "content": [
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Dimulai dari cerita"
                      },
                      "p.description": {
                        "content": "Sebelum kamera dibuka, saya ingin tahu dulu apa yang ingin Anda tunjukkan. Arah bidikan lahir dari percakapan itu, bukan dari daftar pose."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Memburu cahaya yang sewajarnya"
                      },
                      "p.description": {
                        "content": "Saya lebih suka menunggu beberapa menit untuk cahaya pagi yang tepat daripada menciptakan suasana yang tidak pernah ada di tempat itu."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Warna secukupnya"
                      },
                      "p.description": {
                        "content": "Pengolahan akhir dibuat ringan: kontras dan warna dirapikan, tanpa mengubah wajah orang atau mengganti apa pun yang memang ada di lokasi."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Hak pakai yang tidak abu-abu"
                      },
                      "p.description": {
                        "content": "Setiap penyerahan foto disertai kesepakatan tertulis soal penggunaan, kredit, dan batas waktu, sehingga Anda tahu persis apa yang boleh dilakukan."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                }
              ]
            }
          }
        },
        "section#about": {
          "content": {
            "h2.title": {
              "content": "Fotografer di balik Lensa Bebas"
            },
            "p.description": {
              "content": "Dewi Lestari memotret sambil berjalan: menyusuri jalan pedesaan, pasar yang belum ramai, dan jalur pendakian yang masih basah oleh kabut. Ia bekerja lepas untuk klien yang menghargai proses, dan menyimpan sebagian besar karyanya di galeri ini sebagai catatan perjalanan. Bagi Dewi, foto yang baik bukan yang paling tajam, melainkan yang paling jujur."
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": ""
              }
            }
          }
        },
        "section#cta": {
          "content": {
            "h2.title": {
              "content": "Punya cerita yang layak dibingkai?"
            },
            "p.description": {
              "content": "Ceritakan ide, lokasi, atau acara yang sedang Anda siapkan. Kirim surel ke studio@lensabebas.com dan mari bicarakan pendekatan yang paling pas untuknya."
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "mailto:studio@lensabebas.com"
                  },
                  "content": "Hubungi Studio"
                }
              }
            }
          }
        }
      },
      "modules": [
        "animations"
      ]
    },
    {
      "id": "gallery",
      "route": "/galeri",
      "label": "Galeri",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "lensabebas.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Galeri",
                "href": "/galeri"
              },
              {
                "label": "Detail",
                "href": "/galeri/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "eyebrow": "Galeri",
              "title": "Kumpulan bingkai pilihan",
              "description": "Enam karya yang mewakili tiga hal yang paling sering saya buru: jalan yang belum dikenal, wajah orang asing, dan alam yang bergerak pelan. Setiap foto punya cerita di baliknya."
            }
          ]
        },
        "div#gallery": {
          "builder": "grid",
          "isRoot": true,
          "content": [
            {
              "mediaUrl": "",
              "title": "Kabut Pagi di Lereng",
              "category": "Alam",
              "description": "Lembah yang baru terbangun, direkam beberapa saat setelah matahari menembus lapisan kabut pertama."
            },
            {
              "mediaUrl": "",
              "title": "Pasar Sebelum Terang",
              "category": "Perjalanan",
              "description": "Lampu neon, uap dari termos, dan langkah cepat pedagang yang harus selesai sebelum matahari naik."
            },
            {
              "mediaUrl": "",
              "title": "Nenek Penjaga Kebun",
              "category": "Potret",
              "description": "Sesi singkat di teras rumah; tidak ada arahan pose, hanya ia bercerita tentang pohon yang ditanamnya sendiri."
            },
            {
              "mediaUrl": "",
              "title": "Jalan yang Berliku",
              "category": "Perjalanan",
              "description": "Tikungan demi tikungan menuju desa di atas bukit, dengan sawah yang berubah warna tiap kilometer."
            },
            {
              "mediaUrl": "",
              "title": "Wajah di Balik Terpal",
              "category": "Potret",
              "description": "Seorang penjual sayur menoleh sebentar dari lapaknya, tepat sebelum keramaian datang."
            },
            {
              "mediaUrl": "",
              "title": "Sungai yang Membelah Batu",
              "category": "Alam",
              "description": "Air yang tenang di permukaan, tapi terlihat jelas jejak tahun-tahun yang diukirnya di dinding batu."
            }
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "item",
      "route": "/galeri/:id",
      "label": "Detail",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "lensabebas.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Galeri",
                "href": "/galeri"
              },
              {
                "label": "Detail",
                "href": "/galeri/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "eyebrow": "Detail Karya",
              "title": "Melihat lebih dekat satu bingkai",
              "description": "Setiap foto di galeri ini disertai catatan singkat tentang lokasi, waktu, dan alasan momen itu dipertahankan. Silakan telusuri, lalu kembali ke galeri untuk melihat karya lainnya."
            }
          ]
        },
        "div#detail": {
          "builder": "article",
          "isRoot": true,
          "content": [
            {
              "title": "Tentang karya ini",
              "description": "Foto diambil dalam perjalanan pribadi, tanpa pengaturan lokasi dan tanpa orang yang disuruh berpose. Momen seperti ini biasanya hanya bertahan beberapa detik."
            },
            {
              "title": "Lokasi dan waktu",
              "description": "Catatan lapangan mencakup nama tempat dan jam pengambilan gambar, supaya cerita di baliknya tetap bisa ditelusuri oleh siapa pun yang melihatnya."
            },
            {
              "title": "Pengolahan akhir",
              "description": "Penyesuaian dilakukan seperlunya pada pencahayaan dan warna. Tidak ada objek yang dihilangkan atau ditambahkan, kecuali noda debu pada lensa."
            },
            {
              "title": "Tertarik dengan karya serupa?",
              "description": "Karya ini tersedia untuk dipakai dalam proyek editorial maupun pribadi dengan kesepakatan hak pakai. Kirim surel ke studio@lensabebas.com untuk keterangannya."
            }
          ]
        }
      }
    },
    {
      "id": "about",
      "route": "/tentang",
      "label": "Tentang",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "lensabebas.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Galeri",
                "href": "/galeri"
              },
              {
                "label": "Detail",
                "href": "/galeri/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "eyebrow": "Tentang",
              "title": "Lensa Bebas, ruang kerja Dewi Lestari",
              "description": "Sebuah galeri kecil yang tumbuh dari kebiasaan membawa kamera ke mana-mana, lalu menyimpan hasilnya dengan rapi agar bisa dibaca orang lain."
            }
          ]
        },
        "div#story": {
          "builder": "article",
          "isRoot": true,
          "content": [
            {
              "title": "Berawal dari perjalanan",
              "description": "Kamera pertama dibawa bukan untuk proyek, melainkan untuk mendaki dan pulang kampung. Foto-foto awal itu ternyata menyimpan hal yang tidak pernah tercatat di buku catatan mana pun."
            },
            {
              "title": "Cara bekerja sekarang",
              "description": "Saat ini Lensa Bebas mengerjakan pemotretan perjalanan, potret, dan alam untuk klien perorangan maupun lembaga kecil. Keterlibatan seorang asisten dan satu dalang foto sudah cukup untuk sesi yang santai."
            },
            {
              "title": "Di luar kamera",
              "description": "Selain memotret, Dewi menulis catatan perjalanan singkat dan sesekali mengajak orang baru belajar membaca cahaya di kelas yang diadakan secara informal di taman kota."
            },
            {
              "title": "Alamat dan kontak",
              "description": "Studio dapat dikunjungi di Jl. Cempaka No. 21, Jawa Barat 16670, dengan perjanjian sebelumnya melalui surel ke studio@lensabebas.com."
            }
          ]
        }
      }
    }
  ],
  "data": [
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbxa9nlfKUUs6FhU4s8CQ2nIcToLJSp-bR6kt-ows0-gDW2xXU0pWKxOm4wquqjWo42M/exec",
      "params": {
        "apiKey": "CMSAQzK0281FAUuDgR6SQyEWQ6C3YjLA73fF"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbxa9nlfKUUs6FhU4s8CQ2nIcToLJSp-bR6kt-ows0-gDW2xXU0pWKxOm4wquqjWo42M/exec",
      "params": {
        "apiKey": "CMSAQzK0281FAUuDgR6SQyEWQ6C3YjLA73fF"
      }
    }
  ],
  "wizard": {
    "answers": {
      "web-type": "gallery",
      "web-name": "lensabebas.com",
      "web-reason": "menampilkan karya foto perjalanan, potret, dan alam dari seorang fotografer lepas",
      "web-author": "Dewi Lestari",
      "contact-email": "studio@lensabebas.com",
      "contact-company": "Lensa Bebas",
      "address-jalan": "jl. cempaka no.21",
      "address-propinsi": "12",
      "address-kota": "171",
      "address-kecamatan": "2037",
      "address-kelurahan": "27380",
      "address-kodepos": "16670",
      "confirmation": true,
      "detail-product": [
        {}
      ]
    },
    "generatedAt": "2026-12-18T00:39:01.766Z"
  }
};

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const value = record[column];
  return value === undefined || value === null ? "" : value;
}

/** Same cache key HttpService._constructCacheKey() builds for a GET query. */
function homepageCacheKey(query) {
  const parts = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => key + "-" + String(value));
  return (parts.join("|") || "root") + "-get";
}

/**
 * Writes the build-time envelope into localStorage under the key HttpService asks
 * for. Must run BEFORE the HttpService instance is created: its constructor clears
 * the namespace when the expiry marker is missing or stale.
 */
function homepageSeed(seed) {
  if (!seed || !seed.prefix || !Array.isArray(seed.queries)) return;
  try {
    const ttl = (seed.ttlDays || 1) * 24 * 3600 * 1000;
    const now = Date.now();
    const marker = seed.prefix + ":expired-time";
    const known = Number(localStorage.getItem(marker) || 0);
    const fresh = known > now;
    if (!fresh) localStorage.setItem(marker, String(now + ttl));
    const expire = fresh ? known : now + ttl;
    seed.queries.forEach((entry) => {
      const key = seed.prefix + ":" + homepageCacheKey(entry.query);
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({ data: entry.envelope, expire }));
    });
  } catch (error) {
    console.warn("[homepage] seed skipped", error);
  }
}

/** The CMS sometimes echoes the header labels as data[0]; never treat that as a node. */
function homepageHeaderRow(row) {
  return String(homepageRow(row, "uid")) === "uid" || String(homepageRow(row, "component")) === "component";
}

function homepageAt(root, path) {
  let current = root;
  for (const segment of path || []) {
    if (current === null || current === undefined) return null;
    current = current[segment];
  }
  return current;
}

/** Patches the AST by uid: text → node.content, imageUrl → attrs.src, item → payload fields. */
function homepageApply(page, plan, rows) {
  const byUid = {};
  (rows || []).forEach((row) => {
    if (homepageHeaderRow(row)) return;
    const uid = String(homepageRow(row, "uid") || "").trim();
    if (uid) byUid[uid] = row;
  });
  (plan || []).forEach((entry) => {
    const row = byUid[entry.uid];
    if (!row) return;
    const target = homepageAt(page, entry.path);
    if (!target || typeof target !== "object") return;
    const text = String(homepageRow(row, "text"));
    const image = String(homepageRow(row, "imageUrl"));
    if (entry.kind === "item") {
      const fields = entry.fields || { name: "title", text: "description", image: "image" };
      const name = String(homepageRow(row, "name"));
      if (name !== "" && fields.name) target[fields.name] = name;
      if (text !== "" && fields.text) target[fields.text] = text;
      if (image !== "" && fields.image) target[fields.image] = image;
      return;
    }
    if (text !== "") target.content = text;
    if (image !== "") {
      target.attrs = target.attrs || {};
      target.attrs.src = image;
    }
  });
}

async function homepageHydrate(page, plan, http, query) {
  if (!http || !query || !Array.isArray(plan) || !plan.length) return;
  let payload;
  try {
    payload = await http.get(query);
  } catch (error) {
    console.warn("[homepage]", query.sheetName, error);
    return;
  }
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
  // An empty sheet keeps the seed copy: an owner who cleared the sheet has
  // edited the site, it has not broken it.
  homepageApply(page, plan, payload.data);
}


const assets = {
  modules: {
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/animations.js"),
  "@aio-ui/article": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/article.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/base.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/core.js"),
  "@aio-ui/grid": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/grid.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/http-service.js"),
  "@aio-ui/menu": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/menu.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/section.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("article", () => ({ path: "@aio-ui/article" }));
registry.register("grid", () => ({ path: "@aio-ui/grid" }));
registry.register("menu", () => ({ path: "@aio-ui/menu" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSAQzK0281FAUuDgR6SQyEWQ6C3YjLA73fF"};
const HOMEPAGE_SEED = {"prefix":"aio:lensabebas-com:0.3.4:2026-12-18T00:39:01.766Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSAQzK0281FAUuDgR6SQyEWQ6C3YjLA73fF"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"uid":"h-001","component":"menu","name":"menu"},{"uid":"h-002","name":"hero","content":"h-002-c001, h-002-c002, h-002-c003, h-002-c004, h-002-c005"},{"uid":"h-002-c001","name":"eyebrow","text":"Fotografer Lepas · Perjalanan, Potret, Alam"},{"uid":"h-002-c002","name":"title","text":"Bebas melihat, jujur merekam"},{"uid":"h-002-c003","name":"description","text":"Lensa Bebas adalah ruang karya Dewi Lestari, fotografer lepas yang menangkap perjalanan, wajah manusia, dan alam apa adanya. Tanpa banyak aturan, hanya kepekaan pada momen yang tidak pernah terulang."},{"uid":"h-002-c004","name":"media"},{"uid":"h-002-c005","name":"actions","content":"h-002-c005-c001"},{"uid":"h-002-c005-c001","name":"action","text":"Jelajahi Galeri"},{"uid":"h-003","name":"stats","content":"h-003-c001, h-003-c002"},{"uid":"h-003-c001","name":"eyebrow","text":"Sekilas Lensa Bebas"},{"uid":"h-003-c002","name":"stats","content":"h-003-c002-c001, h-003-c002-c002, h-003-c002-c003, h-003-c002-c004"},{"uid":"h-003-c002-c001","name":"item","content":"h-003-c002-c001-c001, h-003-c002-c001-c002"},{"uid":"h-003-c002-c001-c001","name":"rating","text":"120+"},{"uid":"h-003-c002-c001-c002","name":"description","text":"Karya foto terpilih yang dipamerkan di galeri"},{"uid":"h-003-c002-c002","name":"item","content":"h-003-c002-c002-c001, h-003-c002-c002-c002"},{"uid":"h-003-c002-c002-c001","name":"rating","text":"3"},{"uid":"h-003-c002-c002-c002","name":"description","text":"Fokus utama: perjalanan, potret, dan alam"},{"uid":"h-003-c002-c003","name":"item","content":"h-003-c002-c003-c001, h-003-c002-c003-c002"},{"uid":"h-003-c002-c003-c001","name":"rating","text":"1:1"},{"uid":"h-003-c002-c003-c002","name":"description","text":"Setiap sesi dimulai dari obrolan, bukan dari daftar bidikan"},{"uid":"h-003-c002-c004","name":"item","content":"h-003-c002-c004-c001, h-003-c002-c004-c002"},{"uid":"h-003-c002-c004-c001","name":"rating","text":"100%"},{"uid":"h-003-c002-c004-c002","name":"description","text":"Penyerahan foto disertai kesepakatan hak pakai yang jelas"},{"uid":"h-004","name":"benefits","content":"h-004-c001, h-004-c002"},{"uid":"h-004-c001","name":"eyebrow","text":"Cara Bekerja"},{"uid":"h-004-c002","name":"benefits","content":"h-004-c002-c001, h-004-c002-c002, h-004-c002-c003, h-004-c002-c004"},{"uid":"h-004-c002-c001","name":"item","content":"h-004-c002-c001-c001, h-004-c002-c001-c002, h-004-c002-c001-c003"},{"uid":"h-004-c002-c001-c001","name":"title","text":"Dimulai dari cerita"},{"uid":"h-004-c002-c001-c002","name":"description","text":"Sebelum kamera dibuka, saya ingin tahu dulu apa yang ingin Anda tunjukkan. Arah bidikan lahir dari percakapan itu, bukan dari daftar pose."},{"uid":"h-004-c002-c001-c003","name":"media"},{"uid":"h-004-c002-c002","name":"item","content":"h-004-c002-c002-c001, h-004-c002-c002-c002, h-004-c002-c002-c003"},{"uid":"h-004-c002-c002-c001","name":"title","text":"Memburu cahaya yang sewajarnya"},{"uid":"h-004-c002-c002-c002","name":"description","text":"Saya lebih suka menunggu beberapa menit untuk cahaya pagi yang tepat daripada menciptakan suasana yang tidak pernah ada di tempat itu."},{"uid":"h-004-c002-c002-c003","name":"media"},{"uid":"h-004-c002-c003","name":"item","content":"h-004-c002-c003-c001, h-004-c002-c003-c002, h-004-c002-c003-c003"},{"uid":"h-004-c002-c003-c001","name":"title","text":"Warna secukupnya"},{"uid":"h-004-c002-c003-c002","name":"description","text":"Pengolahan akhir dibuat ringan: kontras dan warna dirapikan, tanpa mengubah wajah orang atau mengganti apa pun yang memang ada di lokasi."},{"uid":"h-004-c002-c003-c003","name":"media"},{"uid":"h-004-c002-c004","name":"item","content":"h-004-c002-c004-c001, h-004-c002-c004-c002, h-004-c002-c004-c003"},{"uid":"h-004-c002-c004-c001","name":"title","text":"Hak pakai yang tidak abu-abu"},{"uid":"h-004-c002-c004-c002","name":"description","text":"Setiap penyerahan foto disertai kesepakatan tertulis soal penggunaan, kredit, dan batas waktu, sehingga Anda tahu persis apa yang boleh dilakukan."},{"uid":"h-004-c002-c004-c003","name":"media"},{"uid":"h-005","name":"about","content":"h-005-c001, h-005-c002, h-005-c003"},{"uid":"h-005-c001","name":"title","text":"Fotografer di balik Lensa Bebas"},{"uid":"h-005-c002","name":"description","text":"Dewi Lestari memotret sambil berjalan: menyusuri jalan pedesaan, pasar yang belum ramai, dan jalur pendakian yang masih basah oleh kabut. Ia bekerja lepas untuk klien yang menghargai proses, dan menyimpan sebagian besar karyanya di galeri ini sebagai catatan perjalanan. Bagi Dewi, foto yang baik bukan yang paling tajam, melainkan yang paling jujur."},{"uid":"h-005-c003","name":"media"},{"uid":"h-006","name":"cta","content":"h-006-c001, h-006-c002, h-006-c003"},{"uid":"h-006-c001","name":"title","text":"Punya cerita yang layak dibingkai?"},{"uid":"h-006-c002","name":"description","text":"Ceritakan ide, lokasi, atau acara yang sedang Anda siapkan. Kirim surel ke studio@lensabebas.com dan mari bicarakan pendekatan yang paling pas untuknya."},{"uid":"h-006-c003","name":"actions","content":"h-006-c003-c001"},{"uid":"h-006-c003-c001","name":"action","text":"Hubungi Studio"}],"fields":[{"title":"uid","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"content","type":"textarea"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":51,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:lensabebas-com:0.3.4:2026-12-18T00:39:01.766Z";
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });

const pages = Object.fromEntries(PRESET.pages.map((page) => [page.id, page.content]));

/**
 * The home page AST is already straight data in PRESET. The cache is seeded
 * first, so the read is a hit until TTL; a slow or failed source keeps the seed
 * copy embedded in the AST. Rows patch nodes by uid (no marker attributes).
 */
const HOMEPAGE_PAGE_ID = "home";
const homepagePlan = [
  {
    "uid": "h-001",
    "path": [
      "div#menu"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002",
    "path": [
      "section#hero"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c001",
    "path": [
      "section#hero",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c002",
    "path": [
      "section#hero",
      "content",
      "h1.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c003",
    "path": [
      "section#hero",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c004",
    "path": [
      "section#hero",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005",
    "path": [
      "section#hero",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005-c001",
    "path": [
      "section#hero",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003",
    "path": [
      "section#stats"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c001",
    "path": [
      "section#stats",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002",
    "path": [
      "section#stats",
      "content",
      "div#stats"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c001",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      0,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c001-c001",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      0,
      "article.item",
      "content",
      "strong.rating"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c001-c002",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      0,
      "article.item",
      "content",
      "span.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c002",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      1,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c002-c001",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      1,
      "article.item",
      "content",
      "strong.rating"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c002-c002",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      1,
      "article.item",
      "content",
      "span.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c003",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      2,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c003-c001",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      2,
      "article.item",
      "content",
      "strong.rating"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c003-c002",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      2,
      "article.item",
      "content",
      "span.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c004",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      3,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c004-c001",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      3,
      "article.item",
      "content",
      "strong.rating"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-c004-c002",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      3,
      "article.item",
      "content",
      "span.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004",
    "path": [
      "section#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c001",
    "path": [
      "section#benefits",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c001-c001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c001-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c001-c003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c002-c001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c002-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c002-c003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c003-c001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c003-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c003-c003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c004",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c004-c001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c004-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c004-c003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005",
    "path": [
      "section#about"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c001",
    "path": [
      "section#about",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c002",
    "path": [
      "section#about",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c003",
    "path": [
      "section#about",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-006",
    "path": [
      "section#cta"
    ],
    "kind": "node"
  },
  {
    "uid": "h-006-c001",
    "path": [
      "section#cta",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-006-c002",
    "path": [
      "section#cta",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-006-c003",
    "path": [
      "section#cta",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-006-c003-c001",
    "path": [
      "section#cta",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  }
];
const homepageReady = homepageHydrate(pages[HOMEPAGE_PAGE_ID], homepagePlan, httpService, HOMEPAGE_QUERY);


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "menu"
    ]
  },
  {
    "route": "gallery",
    "requires": [
      "grid",
      "menu",
      "section"
    ]
  },
  {
    "route": "item",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  },
  {
    "route": "about",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0]?.id,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(HashRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;

document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
