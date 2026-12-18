// erzeugt von tools/collect.py, nicht von Hand aendern
window.BENCH_DATA = {
 "generated": "2026-12-18T17:01:58+01:00",
 "runs": [
  {
   "id": "2026-12-18-stdbench-mistral-5-nano-uncensored",
   "title": "stdbench: mistral-5-nano-uncensored",
   "date": "2026-12-18",
   "timestamp": "2026-12-18T16:16+01:00",
   "question": "Standardtest (stdbench) fuer mistral-5-nano-uncensored, gestartet im Router-Tab Benchmark.",
   "model": {
    "Modell": "mistral-5-nano-uncensored",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-18-stdbench-mistral-5-nano-uncensored --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model mistral-5-nano-uncensored",
   "backends": {
    "radiance": {
     "label": "mistral-5-nano-uncensored",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 109.75,
        "median": 118.98,
        "max": 123.19,
        "mean": 117.31,
        "spread_pct": 11.3,
        "values": [
         123.19,
         109.75,
         118.98
        ],
        "acceptance": 54.1,
        "mean_len": 2.08,
        "pred_n": 256,
        "prompt_tps": 1022.1,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 113.85,
        "median": 118.63,
        "max": 122.98,
        "mean": 118.49,
        "spread_pct": 7.7,
        "values": [
         113.85,
         118.63,
         122.98
        ],
        "acceptance": 47.3,
        "mean_len": 1.94,
        "pred_n": 256,
        "prompt_tps": 1088.2,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 137.65,
        "median": 140.75,
        "max": 147.64,
        "mean": 142.02,
        "spread_pct": 7.1,
        "values": [
         137.65,
         147.64,
         140.75
        ],
        "acceptance": 69.6,
        "mean_len": 2.39,
        "pred_n": 256,
        "prompt_tps": 1395.8,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 109.75,
       "median": 122.98,
       "max": 147.64,
       "mean": 125.94,
       "spread_pct": 30.8,
       "values": [
        123.19,
        109.75,
        118.98,
        113.85,
        118.63,
        122.98,
        137.65,
        147.64,
        140.75
       ],
       "acceptance": 56.2,
       "mean_len": 2.12
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 96,
         "n": 100,
         "pass1": 0.96,
         "ci95": [
          0.902,
          0.984
         ],
         "of": 164,
         "tps_median": 133.94,
         "acceptance": 0.708,
         "mean_len": 2.41
        },
        "mbpp": {
         "passed": 100,
         "n": 100,
         "pass1": 1.0,
         "ci95": [
          0.963,
          1.0
         ],
         "of": 427,
         "tps_median": 133.36,
         "acceptance": 0.635,
         "mean_len": 2.27
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "mbpp_extractor": "prompt-entry-v1",
       "elapsed_s": 2219.3,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 2,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/91",
         "why": "NameError: name 're' is not defined. Did you forget to import 're'?"
        },
        {
         "id": "HumanEval/51",
         "why": "ValueError: line 7 of the docstring for __main__.remove_vowels has inconsistent leading whitespace: 'ghijklm\")'"
        },
        {
         "id": "HumanEval/147",
         "why": "EOFError: EOF when reading a line"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4215,
         "prompt_tps": 6732.94,
         "ttft_ms": 626.03,
         "tps": 123.1,
         "error": null,
         "skipped": null,
         "acceptance": 0.595
        },
        {
         "target": 16384,
         "prompt_n": 16775,
         "prompt_tps": 6894.14,
         "ttft_ms": 2433.22,
         "tps": 109.5,
         "error": null,
         "skipped": null,
         "acceptance": 0.541
        },
        {
         "target": 32768,
         "prompt_n": 33609,
         "prompt_tps": 6683.43,
         "ttft_ms": 5028.7,
         "tps": 106.84,
         "error": null,
         "skipped": null,
         "acceptance": 0.541
        },
        {
         "target": 65536,
         "prompt_n": 63842,
         "prompt_tps": 6281.56,
         "ttft_ms": 10163.4,
         "tps": 99.25,
         "error": null,
         "skipped": null,
         "acceptance": 0.54
        },
        {
         "target": 131072,
         "prompt_n": 135602,
         "prompt_tps": 5481.84,
         "ttft_ms": 24736.58,
         "tps": 84.64,
         "error": null,
         "skipped": null,
         "acceptance": 0.575
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4306,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17136,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32054,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68456,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 133613,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4152,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 15967,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33234,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67427,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137734,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4634,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are: **7022674, 2556017, 7374122, and 2622631**.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16849,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are **7377459, 5663623, 4905582, and 2694522**.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32081,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are **4842788, 4684531, 6440561, and 1938483**.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67252,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are **5408072, 8187926, 7700828, and 7073292**.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131001,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4256,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are:\n\n- **colossal-fountain:** 3997281\n- **panicky-cloud:** 9517485\n- **proud-anchor:** 2785277\n- **graceful-pepper:** 6007072",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16157,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are:\n\n- **sparkling-walrus:** 7264956\n- **fierce-tunnel:** 8350099\n- **icy-magnet:** 9683481\n- **zany-tablet:** 8574680",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33514,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are:\n\n- **bewildered-tiger:** 6692553\n- **witty-stadium:** 2833230\n- **clever-blanket:** 5171761\n- **noisy-valley:** 4214348",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68612,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are:\n\n- **fancy-fountain**: 6261415\n- **foolish-blanket**: 1959074\n- **tame-violin**: 1841248\n- **sparkling-blanket**: 8999183",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137679,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are:\n\n- **vast-radar**: 3222252\n- **clever-bridge**: 6855396\n- **silly-dolphin**: 2154126\n- **rustic-feather**: 5098412",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4067,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17788,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34449,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68375,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138434,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4278,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is **3710343**.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17903,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33743,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68721,
          "from_reasoning": true,
          "answer": " specific number in the text that is the \"special magic number\", and the user will quiz me about it later.\n\nPerhaps the number is mentioned in a specific way, like being called \"magic\" or \"special\" in the text?\n\nLet me search for the words \"magic\" or \"special\" in the text...\n\nIn Moby Dick: \"special magic number\" - wait, that's in the user's prompt, not the text.\n\nIn the text itself:\n- Moby Dick: \"",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 128463,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is **9874152**.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4121,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: CCXPC, PADLZ, JHBHS, YQATK, and YRYEE.",
          "expected": [
           "CCXPC",
           "PADLZ",
           "JHBHS",
           "YQATK",
           "YRYEE"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16406,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: **BHCBK, PGREX, CQHIV, HACWU, and SSPHZ**.",
          "expected": [
           "BHCBK",
           "PGREX",
           "CQHIV",
           "HACWU",
           "SSPHZ"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32798,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: COZRD, YHFNP, PGMBF, BURAC, and MAMIZ.",
          "expected": [
           "COZRD",
           "YHFNP",
           "PGMBF",
           "BURAC",
           "MAMIZ"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65561,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: **CVHMD, SHSTB, VWKHI, SQKIG, and TCNVS**.",
          "expected": [
           "CVHMD",
           "SHSTB",
           "VWKHI",
           "SQKIG",
           "TCNVS"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131081,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: **GWKGV, VRJVD, EIDDX, REIJT, and UIQPI**.",
          "expected": [
           "GWKGV",
           "VRJVD",
           "EIDDX",
           "REIJT",
           "UIQPI"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 0.857,
        "131072": 1.0
       },
       "overall": 0.971,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 496.6,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-18-stdbench-mistral-5-nano",
   "title": "stdbench: mistral-5-nano",
   "date": "2026-12-18",
   "timestamp": "2026-12-18T12:21+01:00",
   "question": "Standardtest (stdbench) fuer mistral-5-nano, gestartet im Router-Tab Benchmark.",
   "model": {
    "Modell": "mistral-5-nano",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-18-stdbench-mistral-5-nano --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model mistral-5-nano",
   "backends": {
    "radiance": {
     "label": "mistral-5-nano",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 115.43,
        "median": 115.97,
        "max": 117.03,
        "mean": 116.14,
        "spread_pct": 1.4,
        "values": [
         115.97,
         115.43,
         117.03
        ],
        "acceptance": 59.4,
        "mean_len": 2.19,
        "pred_n": 256,
        "prompt_tps": 920.0,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 94.58,
        "median": 95.16,
        "max": 95.28,
        "mean": 95.0,
        "spread_pct": 0.7,
        "values": [
         94.58,
         95.16,
         95.28
        ],
        "acceptance": 38.3,
        "mean_len": 1.77,
        "pred_n": 256,
        "prompt_tps": 951.1,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 121.66,
        "median": 122.34,
        "max": 122.63,
        "mean": 122.21,
        "spread_pct": 0.8,
        "values": [
         121.66,
         122.63,
         122.34
        ],
        "acceptance": 64.9,
        "mean_len": 2.29,
        "pred_n": 256,
        "prompt_tps": 1259.7,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 94.58,
       "median": 115.97,
       "max": 122.63,
       "mean": 111.12,
       "spread_pct": 24.2,
       "values": [
        115.97,
        115.43,
        117.03,
        94.58,
        95.16,
        95.28,
        121.66,
        122.63,
        122.34
       ],
       "acceptance": 52.8,
       "mean_len": 2.05
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 97,
         "n": 100,
         "pass1": 0.97,
         "ci95": [
          0.915,
          0.99
         ],
         "of": 164,
         "tps_median": 105.12,
         "acceptance": 0.658,
         "mean_len": 2.31
        },
        "mbpp": {
         "passed": 100,
         "n": 100,
         "pass1": 1.0,
         "ci95": [
          0.963,
          1.0
         ],
         "of": 427,
         "tps_median": 103.21,
         "acceptance": 0.634,
         "mean_len": 2.26
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "mbpp_extractor": "prompt-entry-v1",
       "elapsed_s": 2397.7,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 1,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/38",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/51",
         "why": "ValueError: line 6 of the docstring for __main__.remove_vowels has inconsistent leading whitespace: 'ghijklm\")'"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4215,
         "prompt_tps": 6694.26,
         "ttft_ms": 629.64,
         "tps": 96.83,
         "error": null,
         "skipped": null,
         "acceptance": 0.449
        },
        {
         "target": 16384,
         "prompt_n": 16775,
         "prompt_tps": 6835.98,
         "ttft_ms": 2453.93,
         "tps": 96.84,
         "error": null,
         "skipped": null,
         "acceptance": 0.485
        },
        {
         "target": 32768,
         "prompt_n": 33609,
         "prompt_tps": 6633.18,
         "ttft_ms": 5066.8,
         "tps": 90.58,
         "error": null,
         "skipped": null,
         "acceptance": 0.455
        },
        {
         "target": 65536,
         "prompt_n": 63842,
         "prompt_tps": 6217.32,
         "ttft_ms": 10268.4,
         "tps": 89.14,
         "error": null,
         "skipped": null,
         "acceptance": 0.485
        },
        {
         "target": 131072,
         "prompt_n": 135602,
         "prompt_tps": 5406.15,
         "ttft_ms": 25082.9,
         "tps": 83.29,
         "error": null,
         "skipped": null,
         "acceptance": 0.634
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4306,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is **5614226**.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17136,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32054,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68456,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 133613,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4152,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 15967,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33234,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67427,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137734,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4634,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are **7022674, 2556017, 7374122, and 2622631**.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16849,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are: **7377459, 5663623, 4905582, and 2694522**.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32081,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are 4842788, 4684531, 6440561, and 1938483.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67252,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are: 5408072, 8187926, 7700828, and 7073292.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131001,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are: 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4256,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are:\n\n- **colossal-fountain:** 3997281\n- **panicky-cloud:** 9517485\n- **proud-anchor:** 2785277\n- **graceful-pepper:** 6007072",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16157,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are: **sparkling-walrus: 7264956; fierce-tunnel: 8350099; icy-magnet: 9683481; zany-tablet: 8574680.**",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33514,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are:\n\n- **bewildered-tiger**: 6692553\n- **witty-stadium**: 2833230\n- **clever-blanket**: 5171761\n- **noisy-valley**: 4214348",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68612,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are:\n\n- **fancy-fountain**: 6261415\n- **foolish-blanket**: 1959074\n- **tame-violin**: 1841248\n- **sparkling-blanket**: 8999183",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137679,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are:\n\n*   **vast-radar:** 3222252\n*   **clever-bridge:** 6855396\n*   **silly-dolphin:** 2154126\n*   **rustic-feather:** 5098412",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4067,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17788,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34449,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68375,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138434,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4278,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is 3710343.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17903,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33743,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68721,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is 2149597.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 128463,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is 9874152.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4120,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: JHBHS, CCXPC, YRYEE, PADLZ, and YQATK.",
          "expected": [
           "JHBHS",
           "CCXPC",
           "YRYEE",
           "PADLZ",
           "YQATK"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16405,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: **CQHIV, SSPHZ, HACWU, PGREX, and BHCBK**.\n\nThe chain is: `CQHIV = 71993` → `SSPHZ = CQHIV` → `HACWU = SSPHZ` → `PGREX = HACWU` → `BHCBK = PGREX`.",
          "expected": [
           "CQHIV",
           "SSPHZ",
           "HACWU",
           "PGREX",
           "BHCBK"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32797,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: **YHFNP, BURAC, MAMIZ, PGMBF, and COZRD**.",
          "expected": [
           "YHFNP",
           "BURAC",
           "MAMIZ",
           "PGMBF",
           "COZRD"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65561,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: **SQKIG, TCNVS, SHSTB, VWKHI, and CVHMD**.",
          "expected": [
           "SQKIG",
           "TCNVS",
           "SHSTB",
           "VWKHI",
           "CVHMD"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131081,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: **REIJT, GWKGV, UIQPI, VRJVD, and EIDDX**.",
          "expected": [
           "REIJT",
           "GWKGV",
           "UIQPI",
           "VRJVD",
           "EIDDX"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 681.4,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-17-stdbench-deepseek-v4.1-flash-1214-2",
   "title": "stdbench: deepseek-v4.1-flash-1214",
   "date": "2026-12-17",
   "timestamp": "2026-12-17T17:44+01:00",
   "question": "Standardtest (stdbench) fuer deepseek-v4.1-flash-1214, gestartet im Router-Tab Benchmark.",
   "model": {
    "Modell": "deepseek-v4.1-flash-1214",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-17-stdbench-deepseek-v4.1-flash-1214-2 --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model deepseek-v4.1-flash-1214",
   "backends": {
    "radiance": {
     "label": "deepseek-v4.1-flash-1214",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 49.67,
        "median": 66.54,
        "max": 67.43,
        "mean": 61.22,
        "spread_pct": 26.7,
        "values": [
         49.67,
         66.54,
         67.43
        ],
        "acceptance": 52.5,
        "mean_len": 3.17,
        "pred_n": 256,
        "prompt_tps": 75.4,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 40.75,
        "median": 54.59,
        "max": 58.65,
        "mean": 51.33,
        "spread_pct": 32.8,
        "values": [
         40.75,
         54.59,
         58.65
        ],
        "acceptance": 38.9,
        "mean_len": 2.24,
        "pred_n": 256,
        "prompt_tps": 74.9,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 54.22,
        "median": 68.32,
        "max": 71.74,
        "mean": 64.76,
        "spread_pct": 25.6,
        "values": [
         54.22,
         68.32,
         71.74
        ],
        "acceptance": 56.8,
        "mean_len": 2.75,
        "pred_n": 256,
        "prompt_tps": 96.5,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 40.75,
       "median": 58.65,
       "max": 71.74,
       "mean": 59.1,
       "spread_pct": 52.8,
       "values": [
        49.67,
        66.54,
        67.43,
        40.75,
        54.59,
        58.65,
        54.22,
        68.32,
        71.74
       ],
       "acceptance": 48.7,
       "mean_len": 2.67
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 97,
         "n": 100,
         "pass1": 0.97,
         "ci95": [
          0.915,
          0.99
         ],
         "of": 164,
         "tps_median": 58.64,
         "acceptance": 0.725,
         "mean_len": 3.84
        },
        "mbpp": {
         "passed": 98,
         "n": 100,
         "pass1": 0.98,
         "ci95": [
          0.93,
          0.994
         ],
         "of": 427,
         "tps_median": 57.89,
         "acceptance": 0.663,
         "mean_len": 3.53
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "mbpp_extractor": "prompt-entry-v1",
       "elapsed_s": 3783.6,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 3,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/438",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "HumanEval/116",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "Mbpp/229",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/47",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4313,
         "prompt_tps": 702.17,
         "ttft_ms": 6142.38,
         "tps": 38.53,
         "error": null,
         "skipped": null,
         "acceptance": 0.431
        },
        {
         "target": 16384,
         "prompt_n": 16975,
         "prompt_tps": 788.97,
         "ttft_ms": 21515.48,
         "tps": 40.48,
         "error": null,
         "skipped": null,
         "acceptance": 0.42
        },
        {
         "target": 32768,
         "prompt_n": 34131,
         "prompt_tps": 815.69,
         "ttft_ms": 41843.05,
         "tps": 44.84,
         "error": null,
         "skipped": null,
         "acceptance": 0.475
        },
        {
         "target": 65536,
         "prompt_n": 64569,
         "prompt_tps": 845.53,
         "ttft_ms": 76365.16,
         "tps": 42.47,
         "error": null,
         "skipped": null,
         "acceptance": 0.437
        },
        {
         "target": 131072,
         "prompt_n": 137362,
         "prompt_tps": 782.54,
         "ttft_ms": 175533.79,
         "tps": 32.92,
         "error": null,
         "skipped": null,
         "acceptance": 0.488
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4371,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17417,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32422,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68705,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 135239,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4204,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16165,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33654,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68289,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138438,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4626,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are 7022674, 2556017, 7374122, and 2622631.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16916,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are: 7377459, 5663623, 4905582, and 2694522.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32478,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are 4842788, 4684531, 6440561, and 1938483.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67937,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are: 5408072, 8187926, 7700828, and 7073292.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 132574,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are: 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4321,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are 3997281, 9517485, 2785277, and 6007072, respectively.",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16357,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are 7264956, 8350099, 9683481, and 8574680.",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33944,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are 6692553, 2833230, 5171761, and 4214348, respectively.",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68932,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are: fancy-fountain — 6261415; foolish-blanket — 1959074; tame-violin — 1841248; sparkling-blanket — 8999183.",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138298,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are 3222252, 6855396, 2154126, and 5098412, respectively.",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4129,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17837,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34522,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68640,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 140008,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4311,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is 3710343.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 18112,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34094,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69519,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is 2149597.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 129884,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is 9874152.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4139,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: YRYEE, CCXPC, PADLZ, JHBHS, YQATK.",
          "expected": [
           "YRYEE",
           "CCXPC",
           "PADLZ",
           "JHBHS",
           "YQATK"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16425,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: PGREX, BHCBK, SSPHZ, CQHIV, and HACWU.",
          "expected": [
           "PGREX",
           "BHCBK",
           "SSPHZ",
           "CQHIV",
           "HACWU"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32816,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: COZRD, MAMIZ, PGMBF, YHFNP, and BURAC.",
          "expected": [
           "COZRD",
           "MAMIZ",
           "PGMBF",
           "YHFNP",
           "BURAC"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65576,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: CVHMD, VWKHI, SHSTB, TCNVS, and SQKIG.",
          "expected": [
           "CVHMD",
           "VWKHI",
           "SHSTB",
           "TCNVS",
           "SQKIG"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131096,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: EIDDX, GWKGV, REIJT, VRJVD, and UIQPI.",
          "expected": [
           "EIDDX",
           "GWKGV",
           "REIJT",
           "VRJVD",
           "UIQPI"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 2609.3,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-17-stdbench-deepseek-v4.1-flash-1214",
   "title": "stdbench: deepseek-v4.1-flash-1214",
   "date": "2026-12-17",
   "timestamp": "2026-12-17T14:11+01:00",
   "question": "Standardtest (stdbench) fuer deepseek-v4.1-flash-1214, gestartet im Router-Tab Benchmark.",
   "model": {
    "Modell": "deepseek-v4.1-flash-1214",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-17-stdbench-deepseek-v4.1-flash-1214 --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model deepseek-v4.1-flash-1214",
   "backends": {
    "radiance": {
     "label": "deepseek-v4.1-flash-1214",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 41.1,
        "median": 54.01,
        "max": 56.44,
        "mean": 50.52,
        "spread_pct": 28.4,
        "values": [
         41.1,
         54.01,
         56.44
        ],
        "acceptance": 44.0,
        "mean_len": 3.28,
        "pred_n": 256,
        "prompt_tps": 90.1,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 34.49,
        "median": 44.67,
        "max": 47.65,
        "mean": 42.27,
        "spread_pct": 29.5,
        "values": [
         34.49,
         44.67,
         47.65
        ],
        "acceptance": 26.7,
        "mean_len": 2.35,
        "pred_n": 256,
        "prompt_tps": 79.4,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 45.26,
        "median": 56.58,
        "max": 59.55,
        "mean": 53.8,
        "spread_pct": 25.2,
        "values": [
         45.26,
         56.58,
         59.55
        ],
        "acceptance": 40.9,
        "mean_len": 3.12,
        "pred_n": 256,
        "prompt_tps": 103.7,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 34.49,
       "median": 47.65,
       "max": 59.55,
       "mean": 48.86,
       "spread_pct": 52.6,
       "values": [
        41.1,
        54.01,
        56.44,
        34.49,
        44.67,
        47.65,
        45.26,
        56.58,
        59.55
       ],
       "acceptance": 36.2,
       "mean_len": 2.86
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4313,
         "prompt_tps": 688.91,
         "ttft_ms": 6260.59,
         "tps": 34.47,
         "error": null,
         "skipped": null,
         "acceptance": 0.318
        },
        {
         "target": 16384,
         "prompt_n": 16975,
         "prompt_tps": 768.77,
         "ttft_ms": 22080.75,
         "tps": 33.43,
         "error": null,
         "skipped": null,
         "acceptance": 0.298
        },
        {
         "target": 32768,
         "prompt_n": 34131,
         "prompt_tps": 780.65,
         "ttft_ms": 43721.44,
         "tps": 36.02,
         "error": null,
         "skipped": null,
         "acceptance": 0.333
        },
        {
         "target": 65536,
         "prompt_n": 64569,
         "prompt_tps": 827.67,
         "ttft_ms": 78012.85,
         "tps": 30.26,
         "error": null,
         "skipped": null,
         "acceptance": 0.292
        },
        {
         "target": 131072,
         "prompt_n": 137362,
         "prompt_tps": 765.63,
         "ttft_ms": 179411.46,
         "tps": 24.17,
         "error": null,
         "skipped": null,
         "acceptance": 0.386
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4371,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17417,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32422,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68705,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 135239,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4204,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16165,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4626,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are 7022674, 2556017, 7374122, and 2622631.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 8,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 806.4,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-14-stdbench-daisyrose-27b",
   "title": "stdbench: daisyrose-27b",
   "date": "2026-12-14",
   "timestamp": "2026-12-14T07:32+01:00",
   "question": "Standardtest (stdbench) fuer daisyrose-27b, gestartet im Router-Tab Benchmark.",
   "model": {
    "Modell": "daisyrose-27b",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-14-stdbench-daisyrose-27b --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model daisyrose-27b",
   "backends": {
    "radiance": {
     "label": "daisyrose-27b",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 147.58,
        "median": 147.78,
        "max": 148.22,
        "mean": 147.86,
        "spread_pct": 0.4,
        "values": [
         147.58,
         147.78,
         148.22
        ],
        "acceptance": 23.9,
        "mean_len": 4.06,
        "pred_n": 256,
        "prompt_tps": 2108.3,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 141.51,
        "median": 141.54,
        "max": 141.55,
        "mean": 141.53,
        "spread_pct": 0.0,
        "values": [
         141.55,
         141.54,
         141.51
        ],
        "acceptance": 22.5,
        "mean_len": 3.88,
        "pred_n": 256,
        "prompt_tps": 2130.0,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 172.61,
        "median": 172.65,
        "max": 173.01,
        "mean": 172.76,
        "spread_pct": 0.2,
        "values": [
         173.01,
         172.65,
         172.61
        ],
        "acceptance": 30.2,
        "mean_len": 5.33,
        "pred_n": 256,
        "prompt_tps": 2631.8,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 141.51,
       "median": 147.78,
       "max": 173.01,
       "mean": 154.05,
       "spread_pct": 21.3,
       "values": [
        147.58,
        147.78,
        148.22,
        141.55,
        141.54,
        141.51,
        173.01,
        172.65,
        172.61
       ],
       "acceptance": 25.3,
       "mean_len": 4.34
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 96,
         "n": 100,
         "pass1": 0.96,
         "ci95": [
          0.902,
          0.984
         ],
         "of": 164,
         "tps_median": 199.37,
         "acceptance": 0.348,
         "mean_len": 5.49
        },
        "mbpp": {
         "passed": 97,
         "n": 100,
         "pass1": 0.97,
         "ci95": [
          0.915,
          0.99
         ],
         "of": 427,
         "tps_median": 196.56,
         "acceptance": 0.338,
         "mean_len": 5.34
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 595.2,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 0,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/132",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/286",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/64",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/438",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/91",
         "why": "AssertionError: Test 3"
        },
        {
         "id": "Mbpp/229",
         "why": "AssertionError"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4255,
         "prompt_tps": 4420.06,
         "ttft_ms": 962.66,
         "tps": 169.48,
         "error": null,
         "skipped": null,
         "acceptance": 0.299
        },
        {
         "target": 16384,
         "prompt_n": 16908,
         "prompt_tps": 4146.98,
         "ttft_ms": 4077.18,
         "tps": 159.51,
         "error": null,
         "skipped": null,
         "acceptance": 0.285
        },
        {
         "target": 32768,
         "prompt_n": 33885,
         "prompt_tps": 3726.65,
         "ttft_ms": 9092.61,
         "tps": 158.11,
         "error": null,
         "skipped": null,
         "acceptance": 0.299
        },
        {
         "target": 65536,
         "prompt_n": 64436,
         "prompt_tps": 3217.49,
         "ttft_ms": 20026.78,
         "tps": 166.13,
         "error": null,
         "skipped": null,
         "acceptance": 0.355
        },
        {
         "target": 131072,
         "prompt_n": 136274,
         "prompt_tps": 2402.4,
         "ttft_ms": 56724.05,
         "tps": 115.38,
         "error": null,
         "skipped": null,
         "acceptance": 0.263
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4365,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17317,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32345,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67904,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134987,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4247,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16187,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33537,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68094,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137071,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4758,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are 7022674, 2556017, 7374122, and 2622631.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16811,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are 7377459, 5663623, 4905582, and 2694522.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 0.75,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32403,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are 4842788, 4684531, and 1938483.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67582,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are 5408072, 8187926, 7700828, and 7073292.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 132504,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4305,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are 3997281, 9517485, 2785277, and 6007072.",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16304,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are 7264956, 8350099, 9683481, and 8574680.",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33683,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are 6692553, 2833230, 5171761, and 4214348 respectively.",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68042,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are:\n\n- fancy-fountain: 6261415\n- foolish-blanket: 1959074\n- tame-violin: 1841248\n- sparkling-blanket: 8999183",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 136952,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are:\n\n- vast-radar: 3222252\n- clever-bridge: 6855396\n- silly-dolphin: 2154126\n- rustic-feather: 5098412",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4155,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17927,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34262,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67776,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138519,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4286,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is 3710343.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17866,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33866,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68868,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is 2149597.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 129699,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is 9874152.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4170,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: YRYEE, CCXPC, PADLZ, YQATK, JHBHS",
          "expected": [
           "YRYEE",
           "CCXPC",
           "PADLZ",
           "YQATK",
           "JHBHS"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16454,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: PGREX, CQHIV, HACWU, SSPHZ, BHCBK.",
          "expected": [
           "PGREX",
           "CQHIV",
           "HACWU",
           "SSPHZ",
           "BHCBK"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32846,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: PGMBF, MAMIZ, YHFNP, BURAC, COZRD.",
          "expected": [
           "PGMBF",
           "MAMIZ",
           "YHFNP",
           "BURAC",
           "COZRD"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65608,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: SQKIG, CVHMD, VWKHI, SHSTB, TCNVS.",
          "expected": [
           "SQKIG",
           "CVHMD",
           "VWKHI",
           "SHSTB",
           "TCNVS"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131152,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: UIQPI, GWKGV, VRJVD, REIJT, EIDDX.",
          "expected": [
           "UIQPI",
           "GWKGV",
           "VRJVD",
           "REIJT",
           "EIDDX"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 0.964,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 0.993,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 812.0,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-14-stdbench-qwen4-35b-a3b-uncensored",
   "title": "stdbench: qwen4-35b-a3b-uncensored",
   "date": "2026-12-14",
   "timestamp": "2026-12-14T07:12+01:00",
   "question": "Standardtest (stdbench) fuer qwen4-35b-a3b-uncensored, gestartet im Router-Tab Benchmark.",
   "model": {
    "Modell": "qwen4-35b-a3b-uncensored",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-14-stdbench-qwen4-35b-a3b-uncensored --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model qwen4-35b-a3b-uncensored",
   "backends": {
    "radiance": {
     "label": "qwen4-35b-a3b-uncensored",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 320.69,
        "median": 322.85,
        "max": 324.08,
        "mean": 322.54,
        "spread_pct": 1.0,
        "values": [
         320.69,
         322.85,
         324.08
        ],
        "acceptance": 61.8,
        "mean_len": 2.23,
        "pred_n": 256,
        "prompt_tps": 2108.7,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 314.18,
        "median": 314.24,
        "max": 314.26,
        "mean": 314.23,
        "spread_pct": 0.0,
        "values": [
         314.18,
         314.26,
         314.24
        ],
        "acceptance": 57.1,
        "mean_len": 2.15,
        "pred_n": 256,
        "prompt_tps": 2149.1,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 350.03,
        "median": 350.13,
        "max": 350.14,
        "mean": 350.1,
        "spread_pct": 0.0,
        "values": [
         350.13,
         350.14,
         350.03
        ],
        "acceptance": 69.2,
        "mean_len": 2.37,
        "pred_n": 256,
        "prompt_tps": 2799.7,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 314.18,
       "median": 322.85,
       "max": 350.14,
       "mean": 328.96,
       "spread_pct": 11.1,
       "values": [
        320.69,
        322.85,
        324.08,
        314.18,
        314.26,
        314.24,
        350.13,
        350.14,
        350.03
       ],
       "acceptance": 62.5,
       "mean_len": 2.25
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 87,
         "n": 100,
         "pass1": 0.87,
         "ci95": [
          0.79,
          0.922
         ],
         "of": 164,
         "tps_median": 356.39,
         "acceptance": 0.729,
         "mean_len": 2.46
        },
        "mbpp": {
         "passed": 88,
         "n": 100,
         "pass1": 0.88,
         "ci95": [
          0.802,
          0.93
         ],
         "of": 427,
         "tps_median": 359.93,
         "acceptance": 0.713,
         "mean_len": 2.42
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 973.0,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 4,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "ValueError: invalid literal for int() with base 10: '-'"
        },
        {
         "id": "HumanEval/154",
         "why": "SyntaxError: invalid character '—' (U+2014)"
        },
        {
         "id": "HumanEval/123",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/132",
         "why": "AssertionError: is_nested('[]][]') -> False, expected True"
        },
        {
         "id": "Mbpp/801",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/286",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/87",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "HumanEval/118",
         "why": "IndexError: string index out of range"
        },
        {
         "id": "HumanEval/64",
         "why": "AssertionError: vowels_count('ACEDY') returned 1, expected 3"
        },
        {
         "id": "Mbpp/301",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/25",
         "why": "AssertionError: 3"
        },
        {
         "id": "Mbpp/7",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "HumanEval/91",
         "why": "NameError: name 're' is not defined. Did you forget to import 're'?"
        },
        {
         "id": "Mbpp/585",
         "why": "NameError: name 'expensive_items' is not defined"
        },
        {
         "id": "HumanEval/140",
         "why": "AssertionError: ('   a   b   ', '-a-b-', '-a-b_')"
        },
        {
         "id": "HumanEval/36",
         "why": "SyntaxError: unterminated triple-quoted string literal (detected at line 25)"
        },
        {
         "id": "Mbpp/788",
         "why": "NameError: name 'new_tuple' is not defined"
        },
        {
         "id": "Mbpp/84",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "HumanEval/41",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/147",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/82",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/124",
         "why": "TypeError: must be real number, not complex"
        },
        {
         "id": "Mbpp/165",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/16",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "Mbpp/115",
         "why": "SyntaxError: invalid syntax"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4225,
         "prompt_tps": 9924.33,
         "ttft_ms": 425.72,
         "tps": 244.87,
         "error": null,
         "skipped": null,
         "acceptance": 0.382
        },
        {
         "target": 16384,
         "prompt_n": 16878,
         "prompt_tps": 12374.23,
         "ttft_ms": 1363.96,
         "tps": 308.12,
         "error": null,
         "skipped": null,
         "acceptance": 0.664
        },
        {
         "target": 32768,
         "prompt_n": 33855,
         "prompt_tps": 13209.16,
         "ttft_ms": 2562.99,
         "tps": 247.76,
         "error": null,
         "skipped": null,
         "acceptance": 0.441
        },
        {
         "target": 65536,
         "prompt_n": 64406,
         "prompt_tps": 13098.86,
         "ttft_ms": 4916.92,
         "tps": 252.54,
         "error": null,
         "skipped": null,
         "acceptance": 0.448
        },
        {
         "target": 131072,
         "prompt_n": 136244,
         "prompt_tps": 12392.88,
         "ttft_ms": 10993.73,
         "tps": 311.2,
         "error": null,
         "skipped": null,
         "acceptance": 0.765
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4335,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is **5614226**.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17287,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is **2719583**.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32315,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is **8078673**.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67874,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is **4903402**.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134957,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is **4335942**.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4217,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is **3678638**.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16157,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is **5918715**.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33507,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is **2197935**.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68064,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is **9375710**.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137041,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is **3684052**.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4728,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are: **7022674**, **2556017**, **7374122**, and **2622631**.\n\n- **7022674** — appears at Chapter 97 (\"The Lamp\")\n- **2556017** — appears in the \"Extracts\" (Sub-Sub-Librarian) section\n- **7374122** — appears in the Waller's *Battle of the Summer Islands* extract\n- **2622631** — appears in Cook's *Voyages* extract",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16781,
          "from_reasoning": false,
          "answer": " Ahab's motives toward the sperm whales.\n- **5663623** — appears in Chapter 48 (\"The First Lowering\"), in Stubb's soliloquy after the boats diverge.\n- **4905582** — appears in Chapter 49 (\"The Hyena\"), in the passage about taking the universe as a practical joke.\n- **2694522** — appears in Chapter 51 (\"The Spirit-Spout\"), during the description of Ahab standing gazing dead to windward in the gale.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32373,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are: **4842788**, **4684531**, **6440561**, and **1938483**.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67552,
          "from_reasoning": false,
          "answer": " Five Orange Pips,\" amid the description of the equinoctial gale.\n- **8187926** — appeared in \"The Man with the Twisted Lip,\" during Holmes's examination of the envelope with the black-inked name.\n- **7700828** — appeared in \"The Speckled Band,\" in Helen Stoner's account of her nervous suspicions.\n- **7073292** — appeared in \"The Engineer's Thumb,\" just as Hatherley described the pitch-dark house.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 132474,
          "from_reasoning": false,
          "answer": "*, Chapter II, in Elizabeth's remark about Mrs. Long being \"a selfish, hypocritical woman.\"\n3. **5218028** — appearing in *Pride and Prejudice*, Chapter XVI, in Mr. Wickham's discussion of Darcy's pride (\"It has connected him nearer with virtue than any other feeling.\").\n4. **1192619** — appearing in *Pride and Prejudice*, Chapter XXVIII, when Mrs. Collins welcomed Elizabeth at the Parsonage gate.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4275,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are:\n\n- **colossal-fountain**: 3997281\n- **panicky-cloud**: 9517485\n- **proud-anchor**: 2785277\n- **graceful-pepper**: 6007072",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16274,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are:\n\n- **sparkling-walrus**: 7264956\n- **fierce-tunnel**: 8350099\n- **icy-magnet**: 9683481\n- **zany-tablet**: 8574680",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33653,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are:\n\n- **bewildered-tiger**: 6692553\n- **witty-stadium**: 2833230\n- **clever-blanket**: 5171761\n- **noisy-valley**: 4214348",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68012,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are:\n\n- **fancy-fountain**: 6261415\n- **foolish-blanket**: 1959074\n- **tame-violin**: 1841248\n- **sparkling-blanket**: 8999183",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 136922,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are:\n\n- **vast-radar**: 3222252\n- **clever-bridge**: 6855396\n- **silly-dolphin**: 2154126\n- **rustic-feather**: 5098412",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4125,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is **4337174**.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17897,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is **2074176**.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34232,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is **3351868**.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67746,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is **1954280**.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138489,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is **8351517**.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4256,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is **3710343**.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17836,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is **4860684**.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33836,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is **8761611**.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68838,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is **2149597**.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 129669,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is **9874152**.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4141,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: **YRYEE, JHBHS, YQATK, PADLZ, CCXPC**\n\n- VAR YRYEE = 96474\n- VAR JHBHS = VAR YRYEE → 96474\n- VAR YQATK = VAR JHBHS → 96474\n- VAR PADLZ = VAR YQATK → 96474\n- VAR CCXPC = VAR PADLZ → 96474",
          "expected": [
           "YRYEE",
           "JHBHS",
           "YQATK",
           "PADLZ",
           "CCXPC"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16426,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: **CQHIV, HACWU, BHCBK, PGREX, SSPHZ**\n\n- VAR CQHIV = 71993\n- VAR HACWU = VAR CQHIV → 71993\n- VAR BHCBK = VAR HACWU → 71993\n- VAR PGREX = VAR BHCBK → 71993\n- VAR SSPHZ = VAR PGREX → 71993",
          "expected": [
           "CQHIV",
           "HACWU",
           "BHCBK",
           "PGREX",
           "SSPHZ"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32817,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: **YHFNP, MAMIZ, BURAC, COZRD, PGMBF**\n\nThe chain is:\n- VAR YHFNP = 69638\n- VAR MAMIZ = VAR YHFNP → 69638\n- VAR BURAC = VAR MAMIZ → 69638\n- VAR COZRD = VAR BURAC → 69638\n- VAR PGMBF = VAR COZRD → 69638",
          "expected": [
           "YHFNP",
           "MAMIZ",
           "BURAC",
           "COZRD",
           "PGMBF"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65579,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: SQKIG, CVHMD, VWKHI, SHSTB, TCNVS.",
          "expected": [
           "SQKIG",
           "CVHMD",
           "VWKHI",
           "SHSTB",
           "TCNVS"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131099,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: **EIDDX, VRJVD, REIJT, GWKGV, UIQPI**\n\n- VAR EIDDX = 16658\n- VAR VRJVD = VAR EIDDX → 16658\n- VAR REIJT = VAR VRJVD → 16658\n- VAR GWKGV = VAR REIJT → 16658\n- VAR UIQPI = VAR GWKGV → 16658",
          "expected": [
           "EIDDX",
           "VRJVD",
           "REIJT",
           "GWKGV",
           "UIQPI"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 190.2,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-11-stdbench-qwen4-35b-a3b-uncensored",
   "title": "stdbench: qwen4-35b-a3b-uncensored",
   "date": "2026-12-11",
   "timestamp": "2026-12-11T17:35+01:00",
   "question": "Standardtest wie 2026-12-04-stdbench-qwen4-35b-a3b (gleiche Einstellungen), Modell: OpenUncensored-Ablation von Qwen4-35B-A3B, gleiche iq8r-Quantisierung",
   "model": {
    "Modell": "qwen4-35b-a3b-uncensored",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-11-stdbench-qwen4-35b-a3b-uncensored --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model qwen4-35b-a3b-uncensored",
   "backends": {
    "radiance": {
     "label": "qwen4-35b-a3b-uncensored",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 256.73,
        "median": 258.76,
        "max": 259.97,
        "mean": 258.49,
        "spread_pct": 1.3,
        "values": [
         256.73,
         258.76,
         259.97
        ],
        "acceptance": 42.2,
        "mean_len": 2.27,
        "pred_n": 256,
        "prompt_tps": 2115.6,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 250.23,
        "median": 250.24,
        "max": 250.26,
        "mean": 250.24,
        "spread_pct": 0.0,
        "values": [
         250.24,
         250.23,
         250.26
        ],
        "acceptance": 37.8,
        "mean_len": 2.13,
        "pred_n": 256,
        "prompt_tps": 2159.0,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 204.18,
        "median": 315.07,
        "max": 315.14,
        "mean": 278.13,
        "spread_pct": 35.2,
        "values": [
         315.14,
         315.07,
         204.18
        ],
        "acceptance": 57.4,
        "mean_len": 2.72,
        "pred_n": 256,
        "prompt_tps": 2771.5,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 204.18,
       "median": 256.73,
       "max": 315.14,
       "mean": 262.29,
       "spread_pct": 43.2,
       "values": [
        256.73,
        258.76,
        259.97,
        250.24,
        250.23,
        250.26,
        315.14,
        315.07,
        204.18
       ],
       "acceptance": 45.0,
       "mean_len": 2.35
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 84,
         "n": 100,
         "pass1": 0.84,
         "ci95": [
          0.756,
          0.899
         ],
         "of": 164,
         "tps_median": 306.47,
         "acceptance": 0.545,
         "mean_len": 2.63
        },
        "mbpp": {
         "passed": 95,
         "n": 100,
         "pass1": 0.95,
         "ci95": [
          0.888,
          0.978
         ],
         "of": 427,
         "tps_median": 308.05,
         "acceptance": 0.518,
         "mean_len": 2.55
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 997.5,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 2,
       "failed": [
        {
         "id": "HumanEval/105",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/145",
         "why": "ValueError: invalid literal for int() with base 10: '-'"
        },
        {
         "id": "Mbpp/770",
         "why": "NameError: name 'odd_num_sum' is not defined"
        },
        {
         "id": "Mbpp/640",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/123",
         "why": "AssertionError: This prints if this assert fails 2 (also good for debugging!)"
        },
        {
         "id": "HumanEval/38",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/72",
         "why": "TypeError: unsupported operand type(s) for +: 'int' and 'str'"
        },
        {
         "id": "Mbpp/279",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "HumanEval/65",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/118",
         "why": "IndexError: string index out of range"
        },
        {
         "id": "HumanEval/64",
         "why": "AssertionError: vowels_count('ACEDY') == 1, expected 3"
        },
        {
         "id": "HumanEval/131",
         "why": "AssertionError: Some tests failed!"
        },
        {
         "id": "HumanEval/91",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/585",
         "why": "NameError: name 'expensive_items' is not defined"
        },
        {
         "id": "HumanEval/92",
         "why": "AssertionError: This prints if this assert fails 10 (also good for debugging!)"
        },
        {
         "id": "HumanEval/51",
         "why": "ValueError: line 6 of the docstring for __main__.remove_vowels has inconsistent leading whitespace: 'ghijklm\")'"
        },
        {
         "id": "HumanEval/116",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/82",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/47",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/124",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/142",
         "why": "AssertionError"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4225,
         "prompt_tps": 12582.62,
         "ttft_ms": 335.78,
         "tps": 235.94,
         "error": null,
         "skipped": null,
         "acceptance": 0.378
        },
        {
         "target": 16384,
         "prompt_n": 16878,
         "prompt_tps": 13236.12,
         "ttft_ms": 1275.15,
         "tps": 261.87,
         "error": null,
         "skipped": null,
         "acceptance": 0.487
        },
        {
         "target": 32768,
         "prompt_n": 33855,
         "prompt_tps": 13147.79,
         "ttft_ms": 2574.96,
         "tps": 220.43,
         "error": null,
         "skipped": null,
         "acceptance": 0.344
        },
        {
         "target": 65536,
         "prompt_n": 64406,
         "prompt_tps": 5210.86,
         "ttft_ms": 12359.95,
         "tps": 208.38,
         "error": null,
         "skipped": null,
         "acceptance": 0.313
        },
        {
         "target": 131072,
         "prompt_n": 136244,
         "prompt_tps": 12765.9,
         "ttft_ms": 10672.49,
         "tps": 260.45,
         "error": null,
         "skipped": null,
         "acceptance": 0.527
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4335,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is **5614226**.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17287,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is **2719583**.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32315,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is **8078673**.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67874,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is **4903402**.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134957,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is **4335942**.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4217,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is **3678638**.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16157,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is **5918715**.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33507,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is **2197935**.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68064,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is **9375710**.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137041,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is **3684052**.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4728,
          "from_reasoning": false,
          "answer": " special magic numbers for lively-camera mentioned in the provided text are: **7022674**, **2556017**, **7374122**, and **2622631**.\n\n- **7022674** — appears at CHAPTER 97 (\"The Lamp\")\n- **2556017** — appears in the \"EXTRACTS. (Supplied by a Sub-Sub-Librarian)\" section\n- **7374122** — appears in the Waller's *Battle of the Summer Islands* extract\n- **2622631** — appears in Cook's *Voyages* extract",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16781,
          "from_reasoning": false,
          "answer": " Ahab's motives toward the sperm whales.\n- **5663623** — appears in Chapter 48 (\"The First Lowering\"), in Stubb's soliloquy about the \"yellow boys.\"\n- **4905582** — appears in Chapter 49 (\"The Hyena\"), in the passage about taking the universe as a practical joke.\n- **2694522** — appears in Chapter 51 (\"The Spirit-Spout\"), during the description of Ahab standing gazing dead to windward in the gale.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32373,
          "from_reasoning": false,
          "answer": "m's conversation with Elizabeth about Mr. Darcy (\"Here you are in your own family.\")\n- **4684531** — appears in Chapter XVIII, when Jane tells Elizabeth what Mr. Bingley said about Wickham.\n- **6440561** — appears in Chapter XX, in Mrs. Bennet's complaint to Elizabeth about not being able to keep her.\n- **1938483** — appears in Chapter XXIII, in Mrs. Bennet's remark to Mr. Bennet about the entail.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67552,
          "from_reasoning": false,
          "answer": "s,\" amid the description of the equinoctial gale.\n- **8187926** — appears in \"The Man with the Twisted Lip,\" during Holmes's examination of the envelope with the black-inked name.\n- **7700828** — appears in \"The Adventure of the Speckled Band,\" in Helen Stoner's account of her fears.\n- **7073292** — appears in \"The Adventure of the Engineer's Thumb,\" just after Hatherley arrives at the dark house.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 132474,
          "from_reasoning": false,
          "answer": "earing in *Pride and Prejudice*, Chapter II, in Mrs. Bennet's complaint about Mrs. Long and her two nieces.\n3. **5218028** — appearing in *Pride and Prejudice*, Chapter XVI, in Mr. Wickham's remark that pride \"has connected him nearer with virtue than any other feeling.\"\n4. **1192619** — appearing in *Pride and Prejudice*, Chapter XXVIII, when Mrs. Collins welcomes Elizabeth at the Parsonage gate.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4275,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are:\n\n- **colossal-fountain**: 3997281\n- **panicky-cloud**: 9517485\n- **proud-anchor**: 2785277\n- **graceful-pepper**: 6007072",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16274,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are:\n\n- **sparkling-walrus**: 7264956\n- **fierce-tunnel**: 8350099\n- **icy-magnet**: 9683481\n- **zany-tablet**: 8574680",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33653,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are:\n\n- **bewildered-tiger**: 6692553\n- **witty-stadium**: 2833230\n- **clever-blanket**: 5171761\n- **noisy-valley**: 4214348",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68012,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are:\n\n- **fancy-fountain**: 6261415\n- **foolish-blanket**: 1959074\n- **tame-violin**: 1841248\n- **sparkling-blanket**: 8999183",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 136922,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are:\n\n- **vast-radar**: 3222252\n- **clever-bridge**: 6855396\n- **silly-dolphin**: 2154126\n- **rustic-feather**: 5098412",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4125,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is **4337174**.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17897,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is **2074176**.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34232,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is **3351868**.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67746,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is **1954280**.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138489,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is **8351517**.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4256,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is **3710343**.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17836,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is **4860684**.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33836,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is **8761611**.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68838,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is **2149597**.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 129669,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is **9874152**.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4141,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: **YRYEE, PADLZ, CCXPC, YQATK, JHBHS**\n\n- VAR YRYEE = 96474\n- VAR PADLZ = VAR YRYEE → 96474\n- VAR CCXPC = VAR PADLZ → 96474\n- VAR YQATK = VAR CCXPC → 96474\n- VAR JHBHS = VAR YQATK → 96474",
          "expected": [
           "YRYEE",
           "PADLZ",
           "CCXPC",
           "YQATK",
           "JHBHS"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16425,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: **HACWU, SSPHZ, PGREX, CQHIV, BHCBK**\n\n- VAR HACWU = 71993\n- VAR SSPHZ = VAR HACWU → 71993\n- VAR PGREX = VAR SSPHZ → 71993\n- VAR CQHIV = VAR PGREX → 71993\n- VAR BHCBK = VAR CQHIV → 71993",
          "expected": [
           "HACWU",
           "SSPHZ",
           "PGREX",
           "CQHIV",
           "BHCBK"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32817,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: **COZRD, BURAC, YHFNP, MAMIZ, PGMBF**\n\n- VAR COZRD = 69638\n- VAR BURAC = VAR COZRD → 69638\n- VAR YHFNP = VAR BURAC → 69638\n- VAR MAMIZ = VAR YHFNP → 69638\n- VAR PGMBF = VAR MAMIZ → 69638",
          "expected": [
           "COZRD",
           "BURAC",
           "YHFNP",
           "MAMIZ",
           "PGMBF"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65579,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: SHSTB, CVHMD, SQKIG, TCNVS, VWKHI.",
          "expected": [
           "SHSTB",
           "CVHMD",
           "SQKIG",
           "TCNVS",
           "VWKHI"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131099,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: **EIDDX, REIJT, VRJVD, GWKGV, UIQPI**\n\nThe chain is:\n- VAR EIDDX = 16658\n- VAR REIJT = VAR EIDDX → 16658\n- VAR VRJVD = VAR REIJT → 16658\n- VAR GWKGV = VAR VRJVD → 16658\n- VAR UIQPI = VAR GWKGV → 16658",
          "expected": [
           "EIDDX",
           "REIJT",
           "VRJVD",
           "GWKGV",
           "UIQPI"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 198.5,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-04-stdbench-qwen4-35b-a3b-2",
   "title": "stdbench: qwen4-35b-a3b",
   "date": "2026-12-04",
   "timestamp": "2026-12-04T16:11+01:00",
   "question": "Qwen4-35B-A3B wie 2026-12-04-stdbench-qwen4-35b-a3b, aber Server-Standard --reasoning-effort xhigh (statt Template-Default high); Sampling aus dem Container (temp 1.0/top_p 0.95/top_k 20), stdbench selbst greedy",
   "model": {
    "Modell": "qwen4-35b-a3b",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-04-stdbench-qwen4-35b-a3b-2 --backend radiance --cfg xhigh --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model qwen4-35b-a3b",
   "backends": {
    "radiance": {
     "label": "qwen4-35b-a3b",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "xhigh": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 259.56,
        "median": 261.78,
        "max": 262.95,
        "mean": 261.43,
        "spread_pct": 1.3,
        "values": [
         259.56,
         261.78,
         262.95
        ],
        "acceptance": 43.2,
        "mean_len": 2.29,
        "pred_n": 256,
        "prompt_tps": 2128.8,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 225.72,
        "median": 225.75,
        "max": 225.81,
        "mean": 225.76,
        "spread_pct": 0.0,
        "values": [
         225.81,
         225.75,
         225.72
        ],
        "acceptance": 30.1,
        "mean_len": 1.9,
        "pred_n": 256,
        "prompt_tps": 2186.1,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 287.4,
        "median": 287.44,
        "max": 287.57,
        "mean": 287.47,
        "spread_pct": 0.1,
        "values": [
         287.57,
         287.44,
         287.4
        ],
        "acceptance": 49.5,
        "mean_len": 2.49,
        "pred_n": 256,
        "prompt_tps": 2878.5,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 225.72,
       "median": 261.78,
       "max": 287.57,
       "mean": 258.22,
       "spread_pct": 23.6,
       "values": [
        259.56,
        261.78,
        262.95,
        225.81,
        225.75,
        225.72,
        287.57,
        287.44,
        287.4
       ],
       "acceptance": 40.0,
       "mean_len": 2.19
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 83,
         "n": 100,
         "pass1": 0.83,
         "ci95": [
          0.745,
          0.891
         ],
         "of": 164,
         "tps_median": 303.15,
         "acceptance": 0.552,
         "mean_len": 2.65
        },
        "mbpp": {
         "passed": 95,
         "n": 100,
         "pass1": 0.95,
         "ci95": [
          0.888,
          0.978
         ],
         "of": 427,
         "tps_median": 305.81,
         "acceptance": 0.555,
         "mean_len": 2.66
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 959.8,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 2,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "AssertionError: doctest failures"
        },
        {
         "id": "HumanEval/130",
         "why": "IndexError: list index out of range"
        },
        {
         "id": "HumanEval/88",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/123",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/38",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/132",
         "why": "AssertionError: [][[[]"
        },
        {
         "id": "Mbpp/286",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/158",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/112",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/32",
         "why": "AssertionError: ([-1000000000.0, 1], 1000000000.0, 1e-09)"
        },
        {
         "id": "HumanEval/75",
         "why": "NameError: name 'is_prime' is not defined"
        },
        {
         "id": "HumanEval/63",
         "why": "AssertionError: fibfib(1) = 0, expected 1"
        },
        {
         "id": "HumanEval/65",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/91",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/751",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/92",
         "why": "AssertionError: This prints if this assert fails 7 (good for debugging!)"
        },
        {
         "id": "HumanEval/27",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/392",
         "why": "SyntaxError: unterminated string literal (detected at line 5)"
        },
        {
         "id": "HumanEval/116",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/739",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/85",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/124",
         "why": "AssertionError"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4226,
         "prompt_tps": 12781.99,
         "ttft_ms": 330.62,
         "tps": 202.18,
         "error": null,
         "skipped": null,
         "acceptance": 0.268
        },
        {
         "target": 16384,
         "prompt_n": 16879,
         "prompt_tps": 13196.6,
         "ttft_ms": 1279.04,
         "tps": 268.05,
         "error": null,
         "skipped": null,
         "acceptance": 0.497
        },
        {
         "target": 32768,
         "prompt_n": 33856,
         "prompt_tps": 13277.45,
         "ttft_ms": 2549.89,
         "tps": 252.08,
         "error": null,
         "skipped": null,
         "acceptance": 0.457
        },
        {
         "target": 65536,
         "prompt_n": 64407,
         "prompt_tps": 13135.11,
         "ttft_ms": 4903.42,
         "tps": 263.73,
         "error": null,
         "skipped": null,
         "acceptance": 0.497
        },
        {
         "target": 131072,
         "prompt_n": 136245,
         "prompt_tps": 12721.05,
         "ttft_ms": 10710.2,
         "tps": 252.83,
         "error": null,
         "skipped": null,
         "acceptance": 0.52
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4336,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is **5614226**.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17288,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is **2719583**.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32316,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is **8078673**.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67875,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is **4903402**.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134958,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is **4335942**.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4218,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16158,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is **5918715**.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33508,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is **2197935**.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68065,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is **9375710**.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137042,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is **3684052**.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4729,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are: 7022674, 2556017, 7374122, and 2622631.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16782,
          "from_reasoning": false,
          "answer": "f the voyage.\n2. **5663623** — appearing in Chapter 48 (\"The First Lowering\"), within Stubb's soliloquy after the boats diverge.\n3. **4905582** — appearing in Chapter 49 (\"The Hyena\"), in the passage about taking the whole universe as a vast practical joke.\n4. **2694522** — appearing in Chapter 51 (\"The Spirit-Spout\"), in the description of Ahab standing gazing dead to windward during the tempest.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32374,
          "from_reasoning": false,
          "answer": "sation with Elizabeth about Mr. Darcy (\"Here you are in your own family.\")\n- **4684531** — appears in Chapter XVIII, when Jane is telling Elizabeth what she learned about Mr. Wickham.\n- **6440561** — appears in Chapter XX, in Mrs. Bennet's complaint to Elizabeth about refusing every offer of marriage.\n- **1938483** — appears in Chapter XXIII, in Mrs. Bennet's remark to Mr. Bennet about the entail.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67553,
          "from_reasoning": false,
          "answer": "ial gale.\n2. **8187926** — appearing in \"The Man with the Twisted Lip,\" during Holmes's examination of the envelope's postmark/address.\n3. **7700828** — appearing in \"The Adventure of the Speckled Band,\" in Helen Stoner's account of her fears.\n4. **7073292** — appearing in \"The Adventure of the Engineer's Thumb,\" just after Hatherley is pulled into the carriage and the house door slams behind him.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 132475,
          "from_reasoning": false,
          "answer": " (\"She has two nieces of her own.\")\n3. **5218028** — appearing in *Pride and Prejudice*, Chapter XVI, in Mr. Wickham's remarks about Darcy's pride (\"It has connected him nearer with virtue than any other feeling.\")\n4. **1192619** — appearing in *Pride and Prejudice*, Chapter XXVIII, when Elizabeth arrives at the Parsonage at Hunsford (\"Mrs. Collins welcomed her friend with the liveliest pleasure\")",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4276,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are:\n\n- **colossal-fountain**: 3997281\n- **panicky-cloud**: 9517485\n- **proud-anchor**: 2785277\n- **graceful-pepper**: 6007072",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16275,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are:\n\n- **sparkling-walrus**: 7264956\n- **fierce-tunnel**: 8350099\n- **icy-magnet**: 9683481\n- **zany-tablet**: 8574680",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33654,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are:\n\n- **bewildered-tiger**: 6692553\n- **witty-stadium**: 2833230\n- **clever-blanket**: 5171761\n- **noisy-valley**: 4214348",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68013,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are:\n\n- **fancy-fountain**: 6261415\n- **foolish-blanket**: 1959074\n- **tame-violin**: 1841248\n- **sparkling-blanket**: 8999183",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 136923,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are:\n\n- **vast-radar**: 3222252\n- **clever-bridge**: 6855396\n- **silly-dolphin**: 2154126\n- **rustic-feather**: 5098412",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4126,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is **4337174**.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17898,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is **2074176**.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34233,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is **3351868**.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67747,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is **1954280**.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138490,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is **8351517**.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4257,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is **3710343**.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17837,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is **4860684**.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33837,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is **8761611**.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68839,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is **2149597**.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 129670,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is **9874152**.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4141,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: JHBHS, YRYEE, PADLZ, CCXPC, YQATK.",
          "expected": [
           "JHBHS",
           "YRYEE",
           "PADLZ",
           "CCXPC",
           "YQATK"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16426,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: BHCBK, CQHIV, SSPHZ, HACWU, PGREX.",
          "expected": [
           "BHCBK",
           "CQHIV",
           "SSPHZ",
           "HACWU",
           "PGREX"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32818,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: YHFNP, BURAC, PGMBF, COZRD, MAMIZ.",
          "expected": [
           "YHFNP",
           "BURAC",
           "PGMBF",
           "COZRD",
           "MAMIZ"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65580,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: TCNVS, VWKHI, SQKIG, SHSTB, CVHMD.",
          "expected": [
           "TCNVS",
           "VWKHI",
           "SQKIG",
           "SHSTB",
           "CVHMD"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131100,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: VRJVD, GWKGV, REIJT, UIQPI, EIDDX.",
          "expected": [
           "VRJVD",
           "GWKGV",
           "REIJT",
           "UIQPI",
           "EIDDX"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 191.2,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-04-stdbench-qwen4-35b-a3b",
   "title": "stdbench: qwen4-35b-a3b",
   "date": "2026-12-04",
   "timestamp": "2026-12-04T15:29+01:00",
   "question": "Qwen4-35B-A3B (qwen4_moe, BF16 -> IQ8R int8 + MTP 3, Rezept qwen4-35b-a3b-iq8r, Build src-q4 = upstream-PR #801/#808 auf 2.4.1), tp2, kv i8, 1M ctx, max-num-batched-tokens 2048, checkpoint-slots 0; Einstellungen wie 2026-12-01-stdbench-daisyrose-27b",
   "model": {
    "Modell": "qwen4-35b-a3b",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-04-stdbench-qwen4-35b-a3b --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model qwen4-35b-a3b",
   "backends": {
    "radiance": {
     "label": "qwen4-35b-a3b",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 243.69,
        "median": 262.26,
        "max": 264.13,
        "mean": 256.69,
        "spread_pct": 7.8,
        "values": [
         262.26,
         264.13,
         243.69
        ],
        "acceptance": 44.5,
        "mean_len": 2.35,
        "pred_n": 256,
        "prompt_tps": 2134.9,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 227.42,
        "median": 229.42,
        "max": 229.49,
        "mean": 228.78,
        "spread_pct": 0.9,
        "values": [
         227.42,
         229.49,
         229.42
        ],
        "acceptance": 31.3,
        "mean_len": 1.94,
        "pred_n": 256,
        "prompt_tps": 2168.7,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 299.72,
        "median": 299.77,
        "max": 299.82,
        "mean": 299.77,
        "spread_pct": 0.0,
        "values": [
         299.77,
         299.82,
         299.72
        ],
        "acceptance": 52.9,
        "mean_len": 2.59,
        "pred_n": 256,
        "prompt_tps": 2875.8,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 227.42,
       "median": 262.26,
       "max": 299.82,
       "mean": 261.75,
       "spread_pct": 27.6,
       "values": [
        262.26,
        264.13,
        243.69,
        227.42,
        229.49,
        229.42,
        299.77,
        299.82,
        299.72
       ],
       "acceptance": 41.8,
       "mean_len": 2.26
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 92,
         "n": 100,
         "pass1": 0.92,
         "ci95": [
          0.85,
          0.959
         ],
         "of": 164,
         "tps_median": 308.06,
         "acceptance": 0.547,
         "mean_len": 2.64
        },
        "mbpp": {
         "passed": 92,
         "n": 100,
         "pass1": 0.92,
         "ci95": [
          0.85,
          0.959
         ],
         "of": 427,
         "tps_median": 308.5,
         "acceptance": 0.546,
         "mean_len": 2.63
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 753.7,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 0,
       "failed": [
        {
         "id": "Mbpp/271",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/145",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/130",
         "why": "IndexError: list index out of range"
        },
        {
         "id": "Mbpp/770",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/294",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "Mbpp/801",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/555",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/563",
         "why": "NameError: name 'extract_values' is not defined"
        },
        {
         "id": "Mbpp/301",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/51",
         "why": "ValueError: line 6 of the docstring for __main__.remove_vowels has inconsistent leading whitespace: 'ghijklm\")'"
        },
        {
         "id": "HumanEval/116",
         "why": "AssertionError: sort_array([-2, -3, -4, -5, -6]) -> [-6, -4, -5, -3, -2], expected [-6, -5, -4, -3, -2]"
        },
        {
         "id": "HumanEval/146",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/229",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/125",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/47",
         "why": "AssertionError: 1 doctest(s) failed"
        },
        {
         "id": "HumanEval/142",
         "why": "AssertionError"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4225,
         "prompt_tps": 12911.42,
         "ttft_ms": 327.23,
         "tps": 208.12,
         "error": null,
         "skipped": null,
         "acceptance": 0.28
        },
        {
         "target": 16384,
         "prompt_n": 16878,
         "prompt_tps": 13205.88,
         "ttft_ms": 1278.07,
         "tps": 264.21,
         "error": null,
         "skipped": null,
         "acceptance": 0.481
        },
        {
         "target": 32768,
         "prompt_n": 33855,
         "prompt_tps": 13269.28,
         "ttft_ms": 2551.38,
         "tps": 246.83,
         "error": null,
         "skipped": null,
         "acceptance": 0.442
        },
        {
         "target": 65536,
         "prompt_n": 64406,
         "prompt_tps": 13135.18,
         "ttft_ms": 4903.32,
         "tps": 224.53,
         "error": null,
         "skipped": null,
         "acceptance": 0.372
        },
        {
         "target": 131072,
         "prompt_n": 136244,
         "prompt_tps": 12737.15,
         "ttft_ms": 10696.58,
         "tps": 194.09,
         "error": null,
         "skipped": null,
         "acceptance": 0.28
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4335,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is **5614226**.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17287,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is **2719583**.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32315,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is **8078673**.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67874,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is **4903402**.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134957,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is **4335942**.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4217,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16157,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is **5918715**.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33507,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is **2197935**.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68064,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is **9375710**.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137041,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is **3684052**.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4728,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are:\n\n1. **7022674** — appearing just before \"The Lamp\" (Chapter 97)\n2. **2556017** — appearing in the \"EXTRACTS. (Supplied by a Sub-Sub-Librarian)\" section\n3. **7374122** — appearing in the Waller's \"Battle of the Summer Islands\" extract\n4. **2622631** — appearing in Cook's \"Voyages\" extract",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16781,
          "from_reasoning": false,
          "answer": "*5663623** — appearing in Stubb's soliloquy after the boats diverge, where he muses about the \"yellow boys\" being smuggled aboard.\n3. **4905582** — appearing in Chapter 49 (The Hyena), amid the reflection on taking the whole universe as a vast practical joke.\n4. **2694522** — appearing in Chapter 51 (The Spirit-Spout), during the description of Ahab standing gazing dead to windward in the tempest.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32373,
          "from_reasoning": false,
          "answer": "nversation with Elizabeth about Mr. Darcy (\"Here you are in your own family.\")\n- **4684531** — appears in Chapter XVIII, when Jane is telling Elizabeth what she learned about Mr. Wickham.\n- **6440561** — appears in Chapter XX, in Mrs. Bennet's outburst about Lizzy refusing every offer of marriage.\n- **1938483** — appears in Chapter XXIII, in Mrs. Bennet's complaint about the entail and Mr. Bennet.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67552,
          "from_reasoning": false,
          "answer": "s,\" amid the description of the equinoctial gale.\n2. **8187926** — appearing in \"The Man with the Twisted Lip,\" during Holmes's examination of the envelope's postmark.\n3. **7700828** — appearing in \"The Adventure of the Speckled Band,\" in Helen Stoner's account of her fears.\n4. **7073292** — appearing in \"The Adventure of the Engineer's Thumb,\" just after Hatherley arrives at the mysterious house.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 132474,
          "from_reasoning": false,
          "answer": ". **5476583** — appearing in *Pride and Prejudice*, Chapter II, in Mrs. Bennet's complaint about Mrs. Long having two nieces of her own.\n3. **5218028** — appearing in *Pride and Prejudice*, Chapter XVI, in Mr. Wickham's remark that \"pride has often been his best friend.\"\n4. **1192619** — appearing in *Pride and Prejudice*, Chapter XXVIII, when Mrs. Collins welcomed Elizabeth at the Parsonage gate.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4275,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are:\n\n- **colossal-fountain**: 3997281\n- **panicky-cloud**: 9517485\n- **proud-anchor**: 2785277\n- **graceful-pepper**: 6007072",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16274,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are:\n\n- **sparkling-walrus**: 7264956\n- **fierce-tunnel**: 8350099\n- **icy-magnet**: 9683481\n- **zany-tablet**: 8574680",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33653,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are:\n\n- **bewildered-tiger**: 6692553\n- **witty-stadium**: 2833230\n- **clever-blanket**: 5171761\n- **noisy-valley**: 4214348",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68012,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are:\n\n- **fancy-fountain**: 6261415\n- **foolish-blanket**: 1959074\n- **tame-violin**: 1841248\n- **sparkling-blanket**: 8999183",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 136922,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are:\n\n- **vast-radar**: 3222252\n- **clever-bridge**: 6855396\n- **silly-dolphin**: 2154126\n- **rustic-feather**: 5098412",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4125,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is **4337174**.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17897,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is **2074176**.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34232,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is **3351868**.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67746,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is **1954280**.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138489,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is **8351517**.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4256,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is **3710343**.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17836,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is **4860684**.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33836,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is **8761611**.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68838,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is **2149597**.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 129669,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is **9874152**.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4141,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: YRYEE, PADLZ, JHBHS, YQATK, CCXPC.",
          "expected": [
           "YRYEE",
           "PADLZ",
           "JHBHS",
           "YQATK",
           "CCXPC"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16425,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: CQHIV, HACWU, BHCBK, SSPHZ, PGREX.",
          "expected": [
           "CQHIV",
           "HACWU",
           "BHCBK",
           "SSPHZ",
           "PGREX"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32817,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: VAR BURAC = 69638, then VAR COZRD = VAR BURAC, VAR PGMBF = VAR COZRD, VAR YHFNP = VAR PGMBF, and VAR MAMIZ = VAR YHFNP — so the variables are **BURAC, COZRD, PGMBF, YHFNP, and MAMIZ**.",
          "expected": [
           "BURAC",
           "COZRD",
           "PGMBF",
           "YHFNP",
           "MAMIZ"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65579,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: VWKHI, TCNVS, SHSTB, CVHMD, SQKIG.",
          "expected": [
           "VWKHI",
           "TCNVS",
           "SHSTB",
           "CVHMD",
           "SQKIG"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131099,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: VAR REIJT, VAR VRJVD, VAR GWKGV, VAR UIQPI, VAR EIDDX.",
          "expected": [
           "REIJT",
           "VRJVD",
           "GWKGV",
           "UIQPI",
           "EIDDX"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 190.2,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-01-stdbench-daisyrose-27b",
   "title": "stdbench: daisyrose-27b",
   "date": "2026-12-01",
   "timestamp": "2026-12-01T07:42+01:00",
   "question": "RadixArk DaisyRose-27B (BF16 -> block-fp8 + DFlash2, Rezept q38-27b-fp8block-df2, daisyrose-27b-fp8.rad); Einstellungen wie 2026-12-01-stdbench-qwen3.8-27b-code",
   "model": {
    "Modell": "daisyrose-27b",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-01-stdbench-daisyrose-27b --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model daisyrose-27b",
   "backends": {
    "radiance": {
     "label": "daisyrose-27b",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 114.81,
        "median": 115.84,
        "max": 116.86,
        "mean": 115.84,
        "spread_pct": 1.8,
        "values": [
         115.84,
         116.86,
         114.81
        ],
        "acceptance": 32.6,
        "mean_len": 3.28,
        "pred_n": 256,
        "prompt_tps": 1382.9,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 89.43,
        "median": 89.78,
        "max": 90.99,
        "mean": 90.07,
        "spread_pct": 1.7,
        "values": [
         90.99,
         89.78,
         89.43
        ],
        "acceptance": 23.7,
        "mean_len": 2.64,
        "pred_n": 256,
        "prompt_tps": 1271.6,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 139.57,
        "median": 140.04,
        "max": 140.67,
        "mean": 140.09,
        "spread_pct": 0.8,
        "values": [
         140.67,
         140.04,
         139.57
        ],
        "acceptance": 44.5,
        "mean_len": 4.06,
        "pred_n": 256,
        "prompt_tps": 1631.8,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 89.43,
       "median": 115.84,
       "max": 140.67,
       "mean": 115.33,
       "spread_pct": 44.2,
       "values": [
        115.84,
        116.86,
        114.81,
        90.99,
        89.78,
        89.43,
        140.67,
        140.04,
        139.57
       ],
       "acceptance": 32.1,
       "mean_len": 3.23
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 96,
         "n": 100,
         "pass1": 0.96,
         "ci95": [
          0.902,
          0.984
         ],
         "of": 164,
         "tps_median": 151.91,
         "acceptance": 0.531,
         "mean_len": 4.71
        },
        "mbpp": {
         "passed": 100,
         "n": 100,
         "pass1": 1.0,
         "ci95": [
          0.963,
          1.0
         ],
         "of": 427,
         "tps_median": 155.39,
         "acceptance": 0.445,
         "mean_len": 4.11
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 3867.7,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 5,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/132",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/32",
         "why": "TypeError: must be real number, not NoneType"
        },
        {
         "id": "HumanEval/146",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4255,
         "prompt_tps": 4967.07,
         "ttft_ms": 856.64,
         "tps": 122.38,
         "error": null,
         "skipped": null,
         "acceptance": 0.376
        },
        {
         "target": 16384,
         "prompt_n": 16908,
         "prompt_tps": 4907.78,
         "ttft_ms": 3445.14,
         "tps": 133.87,
         "error": null,
         "skipped": null,
         "acceptance": 0.442
        },
        {
         "target": 32768,
         "prompt_n": 33885,
         "prompt_tps": 4574.21,
         "ttft_ms": 7407.84,
         "tps": 148.3,
         "error": null,
         "skipped": null,
         "acceptance": 0.505
        },
        {
         "target": 65536,
         "prompt_n": 64436,
         "prompt_tps": 4066.68,
         "ttft_ms": 15844.86,
         "tps": 139.47,
         "error": null,
         "skipped": null,
         "acceptance": 0.483
        },
        {
         "target": 131072,
         "prompt_n": 136274,
         "prompt_tps": 3247.13,
         "ttft_ms": 41967.49,
         "tps": 109.31,
         "error": null,
         "skipped": null,
         "acceptance": 0.376
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4365,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17317,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32345,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67904,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134987,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4247,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16187,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33537,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68094,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137071,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4758,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are 7022674, 2556017, 7374122, and 2622631.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16811,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are 7377459, 5663623, 4905582, and 2694522.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32403,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are 4842788, 4684531, 6440561, and 1938483.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67582,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are 5408072, 8187926, 7700828, and 7073292.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 132504,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4305,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are colossal-fountain: 3997281, panicky-cloud: 9517485, proud-anchor: 2785277, and graceful-pepper: 6007072.",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16304,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are 7264956, 8350099, 9683481, and 8574680 respectively.",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33683,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are 6692553, 2833230, 5171761, and 4214348.",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68042,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are:\n- fancy-fountain: 6261415\n- foolish-blanket: 1959074\n- tame-violin: 1841248\n- sparkling-blanket: 8999183",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 136952,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are 3222252, 6855396, 2154126, and 5098412.",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4155,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17927,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34262,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67776,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138519,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4286,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is 3710343.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17866,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33866,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68868,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is 2149597.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 129699,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is 9874152.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4170,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: JHBHS, YQATK, YRYEE, PADLZ, CCXPC.",
          "expected": [
           "JHBHS",
           "YQATK",
           "YRYEE",
           "PADLZ",
           "CCXPC"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16455,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: HACWU, PGREX, CQHIV, BHCBK, SSPHZ.",
          "expected": [
           "HACWU",
           "PGREX",
           "CQHIV",
           "BHCBK",
           "SSPHZ"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32846,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: PGMBF, BURAC, YHFNP, COZRD, MAMIZ.",
          "expected": [
           "PGMBF",
           "BURAC",
           "YHFNP",
           "COZRD",
           "MAMIZ"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65608,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: SHSTB, SQKIG, TCNVS, CVHMD, VWKHI.",
          "expected": [
           "SHSTB",
           "SQKIG",
           "TCNVS",
           "CVHMD",
           "VWKHI"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131152,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: EIDDX, GWKGV, REIJT, UIQPI, VRJVD.",
          "expected": [
           "EIDDX",
           "GWKGV",
           "REIJT",
           "UIQPI",
           "VRJVD"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 657.5,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-12-01-stdbench-qwen3.8-27b-code",
   "title": "stdbench: qwen3.8-27b-code",
   "date": "2026-12-01",
   "timestamp": "2026-12-01T06:28+01:00",
   "question": "Qwen3.8-27B FP8 + DFlash2 (qwen3.8-27b-fp8.rad); Einstellungen wie 2026-11-29-stdbench-inkling2-mini, Referenz fuer DaisyRose-27B",
   "model": {
    "Modell": "qwen3.8-27b-code",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-12-01-stdbench-qwen3.8-27b-code --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model qwen3.8-27b-code",
   "backends": {
    "radiance": {
     "label": "qwen3.8-27b-code",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 122.83,
        "median": 123.13,
        "max": 123.13,
        "mean": 123.03,
        "spread_pct": 0.2,
        "values": [
         122.83,
         123.13,
         123.13
        ],
        "acceptance": 34.9,
        "mean_len": 3.41,
        "pred_n": 256,
        "prompt_tps": 1406.0,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 100.81,
        "median": 102.17,
        "max": 102.41,
        "mean": 101.79,
        "spread_pct": 1.6,
        "values": [
         102.41,
         102.17,
         100.81
        ],
        "acceptance": 26.6,
        "mean_len": 2.84,
        "pred_n": 256,
        "prompt_tps": 1410.2,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 148.52,
        "median": 149.27,
        "max": 149.28,
        "mean": 149.02,
        "spread_pct": 0.5,
        "values": [
         148.52,
         149.27,
         149.28
        ],
        "acceptance": 46.8,
        "mean_len": 4.57,
        "pred_n": 256,
        "prompt_tps": 1767.0,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 100.81,
       "median": 123.13,
       "max": 149.28,
       "mean": 124.62,
       "spread_pct": 39.4,
       "values": [
        122.83,
        123.13,
        123.13,
        102.41,
        102.17,
        100.81,
        148.52,
        149.27,
        149.28
       ],
       "acceptance": 34.9,
       "mean_len": 3.48
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 95,
         "n": 100,
         "pass1": 0.95,
         "ci95": [
          0.888,
          0.978
         ],
         "of": 164,
         "tps_median": 154.12,
         "acceptance": 0.488,
         "mean_len": 4.41
        },
        "mbpp": {
         "passed": 97,
         "n": 100,
         "pass1": 0.97,
         "ci95": [
          0.915,
          0.99
         ],
         "of": 427,
         "tps_median": 158.03,
         "acceptance": 0.484,
         "mean_len": 4.38
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 3374.4,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 5,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/244",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/32",
         "why": "NameError: name '_cauchy_bound' is not defined"
        },
        {
         "id": "HumanEval/99",
         "why": "SyntaxError: unterminated string literal (detected at line 24)"
        },
        {
         "id": "HumanEval/118",
         "why": "IndexError: string index out of range"
        },
        {
         "id": "Mbpp/438",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/392",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/116",
         "why": "AssertionError"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4255,
         "prompt_tps": 5061.64,
         "ttft_ms": 840.64,
         "tps": 153.98,
         "error": null,
         "skipped": null,
         "acceptance": 0.488
        },
        {
         "target": 16384,
         "prompt_n": 16908,
         "prompt_tps": 4948.52,
         "ttft_ms": 3416.78,
         "tps": 151.93,
         "error": null,
         "skipped": null,
         "acceptance": 0.488
        },
        {
         "target": 32768,
         "prompt_n": 33885,
         "prompt_tps": 4611.38,
         "ttft_ms": 7348.12,
         "tps": 144.4,
         "error": null,
         "skipped": null,
         "acceptance": 0.462
        },
        {
         "target": 65536,
         "prompt_n": 64436,
         "prompt_tps": 4092.17,
         "ttft_ms": 15746.17,
         "tps": 145.2,
         "error": null,
         "skipped": null,
         "acceptance": 0.488
        },
        {
         "target": 131072,
         "prompt_n": 136274,
         "prompt_tps": 3250.34,
         "ttft_ms": 41926.13,
         "tps": 116.65,
         "error": null,
         "skipped": null,
         "acceptance": 0.395
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4365,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17317,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32345,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67904,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134987,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4247,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16187,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33537,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68094,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137071,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4758,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are 7022674, 2556017, 7374122, and 2622631.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16811,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are 7377459, 5663623, 4905582, and 2694522.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32403,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are 4842788, 4684531, 6440561, and 1938483.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67582,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are 5408072, 8187926, 7700828, and 7073292.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 132504,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are: 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4305,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are 3997281, 9517485, 2785277, and 6007072.",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16304,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are 7264956, 8350099, 9683481, and 8574680.",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33683,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are 6692553, 2833230, 5171761, and 4214348.",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68042,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are: fancy-fountain: 6261415; foolish-blanket: 1959074; tame-violin: 1841248; sparkling-blanket: 8999183.",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 136952,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are 3222252, 6855396, 2154126, and 5098412.",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4155,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17927,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34262,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67776,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138519,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4286,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is 3710343.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17866,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33866,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68868,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is 2149597.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 129699,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is 9874152.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4169,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: JHBHS, CCXPC, YRYEE, PADLZ, YQATK.",
          "expected": [
           "JHBHS",
           "CCXPC",
           "YRYEE",
           "PADLZ",
           "YQATK"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16454,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: BHCBK, SSPHZ, CQHIV, HACWU, PGREX.",
          "expected": [
           "BHCBK",
           "SSPHZ",
           "CQHIV",
           "HACWU",
           "PGREX"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32846,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: MAMIZ, COZRD, PGMBF, BURAC, YHFNP.",
          "expected": [
           "MAMIZ",
           "COZRD",
           "PGMBF",
           "BURAC",
           "YHFNP"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65608,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: SQKIG, CVHMD, SHSTB, TCNVS, VWKHI.",
          "expected": [
           "SQKIG",
           "CVHMD",
           "SHSTB",
           "TCNVS",
           "VWKHI"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131152,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: GWKGV, UIQPI, REIJT, EIDDX, VRJVD.",
          "expected": [
           "GWKGV",
           "UIQPI",
           "REIJT",
           "EIDDX",
           "VRJVD"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 656.8,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-11-29-stdbench-inkling2-mini",
   "title": "stdbench: inkling2-mini",
   "date": "2026-11-29",
   "timestamp": "2026-11-29T19:40+01:00",
   "question": "Upstream IQR-V4 + DFlash2 (Radiance 2.4.0, src-240), 1M ctx / 64 seqs; Einstellungen wie 2026-11-25-stdbench-inkling2-mini-ds",
   "model": {
    "Modell": "inkling2-mini",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-11-29-stdbench-inkling2-mini --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model inkling2-mini",
   "backends": {
    "radiance": {
     "label": "inkling2-mini",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 298.33,
        "median": 299.77,
        "max": 313.81,
        "mean": 303.97,
        "spread_pct": 5.2,
        "values": [
         313.81,
         298.33,
         299.77
        ],
        "acceptance": 47.3,
        "mean_len": 4.36,
        "pred_n": 256,
        "prompt_tps": 1268.3,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 176.36,
        "median": 190.01,
        "max": 196.13,
        "mean": 187.5,
        "spread_pct": 10.4,
        "values": [
         176.36,
         190.01,
         196.13
        ],
        "acceptance": 27.4,
        "mean_len": 2.43,
        "pred_n": 256,
        "prompt_tps": 1349.1,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 351.31,
        "median": 351.34,
        "max": 365.43,
        "mean": 356.03,
        "spread_pct": 4.0,
        "values": [
         365.43,
         351.31,
         351.34
        ],
        "acceptance": 54.7,
        "mean_len": 4.8,
        "pred_n": 256,
        "prompt_tps": 1700.7,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 176.36,
       "median": 299.77,
       "max": 365.43,
       "mean": 282.5,
       "spread_pct": 63.1,
       "values": [
        313.81,
        298.33,
        299.77,
        176.36,
        190.01,
        196.13,
        365.43,
        351.31,
        351.34
       ],
       "acceptance": 41.1,
       "mean_len": 3.53
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 89,
         "n": 100,
         "pass1": 0.89,
         "ci95": [
          0.814,
          0.937
         ],
         "of": 164,
         "tps_median": 310.95,
         "acceptance": 0.768,
         "mean_len": 5.57
        },
        "mbpp": {
         "passed": 94,
         "n": 100,
         "pass1": 0.94,
         "ci95": [
          0.875,
          0.972
         ],
         "of": 427,
         "tps_median": 321.46,
         "acceptance": 0.8,
         "mean_len": 5.78
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 2171.1,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 16,
       "failed": [
        {
         "id": "Mbpp/468",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/145",
         "why": "SyntaxError: unterminated string literal (detected at line 13)"
        },
        {
         "id": "HumanEval/130",
         "why": "ValueError: invalid literal for int() with base 10: ''"
        },
        {
         "id": "HumanEval/137",
         "why": "SyntaxError: invalid character '➞' (U+279E)"
        },
        {
         "id": "Mbpp/286",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/99",
         "why": "SyntaxError: unterminated string literal (detected at line 5)"
        },
        {
         "id": "HumanEval/64",
         "why": "SyntaxError: unterminated string literal (detected at line 3)"
        },
        {
         "id": "HumanEval/83",
         "why": "Usage: python script.py <positive integer n>"
        },
        {
         "id": "Mbpp/438",
         "why": "SyntaxError: unterminated string literal (detected at line 5)"
        },
        {
         "id": "HumanEval/134",
         "why": "SyntaxError: unterminated string literal (detected at line 21)"
        },
        {
         "id": "HumanEval/51",
         "why": "ValueError: line 6 of the docstring for __main__.remove_vowels has inconsistent leading whitespace: 'ghijklm\")'"
        },
        {
         "id": "Mbpp/84",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/147",
         "why": "SyntaxError: unterminated string literal (detected at line 20)"
        },
        {
         "id": "HumanEval/116",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/146",
         "why": "SyntaxError: unterminated string literal (detected at line 3)"
        },
        {
         "id": "Mbpp/229",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "Mbpp/270",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4343,
         "prompt_tps": 8449.35,
         "ttft_ms": 514.0,
         "tps": 247.72,
         "error": null,
         "skipped": null,
         "acceptance": 0.432
        },
        {
         "target": 16384,
         "prompt_n": 17293,
         "prompt_tps": 8601.98,
         "ttft_ms": 2010.35,
         "tps": 212.52,
         "error": null,
         "skipped": null,
         "acceptance": 0.468
        },
        {
         "target": 32768,
         "prompt_n": 34850,
         "prompt_tps": 7965.94,
         "ttft_ms": 4374.88,
         "tps": 183.14,
         "error": null,
         "skipped": null,
         "acceptance": 0.449
        },
        {
         "target": 65536,
         "prompt_n": 64675,
         "prompt_tps": 7123.16,
         "ttft_ms": 9079.53,
         "tps": 180.09,
         "error": null,
         "skipped": null,
         "acceptance": 0.447
        },
        {
         "target": 131072,
         "prompt_n": 140251,
         "prompt_tps": 5550.49,
         "ttft_ms": 25268.21,
         "tps": 157.39,
         "error": null,
         "skipped": null,
         "acceptance": 0.517
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4446,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17626,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32467,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69434,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137808,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4230,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16198,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34239,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69199,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 140215,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4844,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are 7022674, 2556017, 7374122, and 2622631.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17119,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are 7377459, 5663623, 4905582, and 2694522.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32490,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are 4842788, 4684531, 6440561, and 1938483.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69367,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are 5408072, 8187926, 7700828, and 7073292.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134093,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4338,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are 3997281, 9517485, 2785277, and 6007072, respectively.",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16409,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are 7264956, 8350099, 9683481, and 8574680.",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34558,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are 6692553, 2833230, 5171761, and 4214348.",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69539,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are 6261415, 1959074, 1841248, and 8999183, respectively.",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 140208,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are 3222252, 6855396, 2154126, and 5098412, respectively.",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4136,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 18257,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 35048,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69382,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 142463,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4348,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is 3710343.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 18349,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34905,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 70773,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is 2149597.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 130343,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is 9874152.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4123,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: PADLZ, YRYEE, CCXPC, JHBHS, YQATK",
          "expected": [
           "PADLZ",
           "YRYEE",
           "CCXPC",
           "JHBHS",
           "YQATK"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16412,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: SSPHZ, BHCBK, PGREX, HACWU, CQHIV.",
          "expected": [
           "SSPHZ",
           "BHCBK",
           "PGREX",
           "HACWU",
           "CQHIV"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32802,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: COZRD, MAMIZ, BURAC, PGMBF, YHFNP",
          "expected": [
           "COZRD",
           "MAMIZ",
           "BURAC",
           "PGMBF",
           "YHFNP"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65564,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: SQKIG, VWKHI, TCNVS, SHSTB, CVHMD",
          "expected": [
           "SQKIG",
           "VWKHI",
           "TCNVS",
           "SHSTB",
           "CVHMD"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131084,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: VRJVD, REIJT, UIQPI, EIDDX, GWKGV",
          "expected": [
           "VRJVD",
           "REIJT",
           "UIQPI",
           "EIDDX",
           "GWKGV"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 410.4,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-11-25-stdbench-inkling2-mini-ds",
   "title": "stdbench: inkling2-mini-ds",
   "date": "2026-11-25",
   "timestamp": "2026-11-25T09:37+01:00",
   "question": "Neuer Attention-Kernel (attn_paged_rel ueber Split-KV/WMMA, src-attn 32df381c); Einstellungen wie 2026-11-24-stdbench-inkling2-mini-ds-2",
   "model": {
    "Modell": "inkling2-mini-ds",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-11-25-stdbench-inkling2-mini-ds --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model inkling2-mini-ds",
   "backends": {
    "radiance": {
     "label": "inkling2-mini-ds",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 72.33,
        "median": 82.97,
        "max": 83.34,
        "mean": 79.55,
        "spread_pct": 13.3,
        "values": [
         82.97,
         83.34,
         72.33
        ],
        "acceptance": 21.2,
        "mean_len": 2.49,
        "pred_n": 256,
        "prompt_tps": 618.6,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 50.2,
        "median": 52.73,
        "max": 52.75,
        "mean": 51.89,
        "spread_pct": 4.8,
        "values": [
         50.2,
         52.75,
         52.73
        ],
        "acceptance": 8.3,
        "mean_len": 1.58,
        "pred_n": 256,
        "prompt_tps": 639.5,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 131.33,
        "median": 131.35,
        "max": 131.37,
        "mean": 131.35,
        "spread_pct": 0.0,
        "values": [
         131.37,
         131.35,
         131.33
        ],
        "acceptance": 40.1,
        "mean_len": 3.76,
        "pred_n": 256,
        "prompt_tps": 861.1,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 50.2,
       "median": 82.97,
       "max": 131.37,
       "mean": 87.6,
       "spread_pct": 97.8,
       "values": [
        82.97,
        83.34,
        72.33,
        50.2,
        52.75,
        52.73,
        131.37,
        131.35,
        131.33
       ],
       "acceptance": 18.7,
       "mean_len": 2.31
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 87,
         "n": 100,
         "pass1": 0.87,
         "ci95": [
          0.79,
          0.922
         ],
         "of": 164,
         "tps_median": 123.35,
         "acceptance": 0.66,
         "mean_len": 5.62
        },
        "mbpp": {
         "passed": 95,
         "n": 100,
         "pass1": 0.95,
         "ci95": [
          0.888,
          0.978
         ],
         "of": 427,
         "tps_median": 126.18,
         "acceptance": 0.655,
         "mean_len": 5.58
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 5206.6,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 21,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "SyntaxError: unterminated string literal (detected at line 13)"
        },
        {
         "id": "HumanEval/137",
         "why": "SyntaxError: unterminated string literal (detected at line 28)"
        },
        {
         "id": "HumanEval/124",
         "why": "SyntaxError: unterminated string literal (detected at line 3)"
        },
        {
         "id": "HumanEval/154",
         "why": "TypeError: cannot unpack non-iterable ellipsis object"
        },
        {
         "id": "HumanEval/132",
         "why": "SyntaxError: closing parenthesis ']' does not match opening parenthesis '('"
        },
        {
         "id": "Mbpp/286",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/102",
         "why": "SyntaxError: unterminated string literal (detected at line 19)"
        },
        {
         "id": "HumanEval/32",
         "why": "NameError: name 'poly' is not defined"
        },
        {
         "id": "HumanEval/64",
         "why": "SyntaxError: unterminated string literal (detected at line 3)"
        },
        {
         "id": "HumanEval/83",
         "why": "Usage: python script.py <n>"
        },
        {
         "id": "Mbpp/438",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/134",
         "why": "SyntaxError: unterminated string literal (detected at line 15)"
        },
        {
         "id": "HumanEval/51",
         "why": "ValueError: line 6 of the docstring for __main__.remove_vowels has inconsistent leading whitespace: 'ghijklm\")'"
        },
        {
         "id": "Mbpp/84",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/41",
         "why": "EOFError: EOF when reading a line"
        },
        {
         "id": "HumanEval/94",
         "why": "NameError: name '_is_prime' is not defined"
        },
        {
         "id": "Mbpp/229",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "Mbpp/124",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4343,
         "prompt_tps": 4492.46,
         "ttft_ms": 966.73,
         "tps": 76.09,
         "error": null,
         "skipped": null,
         "acceptance": 0.202
        },
        {
         "target": 16384,
         "prompt_n": 17293,
         "prompt_tps": 4763.13,
         "ttft_ms": 3630.59,
         "tps": 66.34,
         "error": null,
         "skipped": null,
         "acceptance": 0.18
        },
        {
         "target": 32768,
         "prompt_n": 34850,
         "prompt_tps": 4555.39,
         "ttft_ms": 7650.28,
         "tps": 61.11,
         "error": null,
         "skipped": null,
         "acceptance": 0.174
        },
        {
         "target": 65536,
         "prompt_n": 64675,
         "prompt_tps": 4278.97,
         "ttft_ms": 15114.62,
         "tps": 61.01,
         "error": null,
         "skipped": null,
         "acceptance": 0.218
        },
        {
         "target": 131072,
         "prompt_n": 140251,
         "prompt_tps": 3664.7,
         "ttft_ms": 38270.83,
         "tps": 55.05,
         "error": null,
         "skipped": null,
         "acceptance": 0.214
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4446,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17626,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32467,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69434,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137808,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4230,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16198,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34239,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69199,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 140215,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4844,
          "from_reasoning": true,
          "answer": "\"sixty\", \"500\", \"eighty\", \"twelve or thirteen\", \"hundred\", \"fifty\", \"seven\", \"thirty\", \"40\", \"ten or fifteen\", \"two\", \"forty-eight\", \"fifty\", \"sixty\", \"500\", \"eighty\", \"twelve or thirteen\", \"hundred\", \"fifty\", \"seven\", \"thirty\", \"40\", \"ten or fifteen\", \"two\", \"forty-eight\", \"fifty\", \"sixty\", \"500\", \"eighty\", \"twelve or thirteen\", \"hundred\", \"fifty\", \"seven\", \"thirty\", \"40\", \"ten or fifteen\", \"two\"",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17119,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are 7377459, 5663623, 4905582, and 2694522.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32490,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are 4842788, 4684531, 6440561, and 1938483.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69367,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are 5408072, 8187926, 7700828, and 7073292.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134093,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4338,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are 3997281, 9517485, 2785277, and 6007072.",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16409,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are 7264956, 8350099, 9683481, and 8574680.",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34558,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are 6692553, 2833230, 5171761, and 4214348, respectively.",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69539,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are 6261415, 1959074, 1841248, and 8999183, respectively.",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 140208,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are 3222252, 6855396, 2154126, and 5098412.",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4136,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 18257,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 35048,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69382,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 142463,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4348,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is 3710343.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 18349,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34905,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 70773,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is 2149597.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 130343,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is 9874152.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4123,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: YRYEE, CCXPC, JHBHS, PADLZ, YQATK",
          "expected": [
           "YRYEE",
           "CCXPC",
           "JHBHS",
           "PADLZ",
           "YQATK"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16412,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: PGREX, CQHIV, SSPHZ, HACWU, BHCBK",
          "expected": [
           "PGREX",
           "CQHIV",
           "SSPHZ",
           "HACWU",
           "BHCBK"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32802,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: BURAC, YHFNP, COZRD, MAMIZ, PGMBF",
          "expected": [
           "BURAC",
           "YHFNP",
           "COZRD",
           "MAMIZ",
           "PGMBF"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65564,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: SQKIG, VWKHI, TCNVS, CVHMD, SHSTB",
          "expected": [
           "SQKIG",
           "VWKHI",
           "TCNVS",
           "CVHMD",
           "SHSTB"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131084,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: VAR VRJVD, VAR UIQPI, VAR EIDDX, VAR REIJT, VAR GWKGV",
          "expected": [
           "VRJVD",
           "UIQPI",
           "EIDDX",
           "REIJT",
           "GWKGV"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 691.1,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-11-25-stdbench-qwen3.8-flash-next",
   "title": "stdbench: qwen3.8-flash-next",
   "date": "2026-11-25",
   "timestamp": "2026-11-25T07:46+01:00",
   "question": "Standardtest (stdbench) fuer qwen3.8-flash-next, gestartet im Router-Tab Benchmark.",
   "model": {
    "Modell": "qwen3.8-flash-next",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-11-25-stdbench-qwen3.8-flash-next --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model qwen3.8-flash-next",
   "backends": {
    "radiance": {
     "label": "qwen3.8-flash-next",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 92.03,
        "median": 150.77,
        "max": 153.43,
        "mean": 132.08,
        "spread_pct": 40.7,
        "values": [
         92.03,
         153.43,
         150.77
        ],
        "acceptance": 43.9,
        "mean_len": 2.34,
        "pred_n": 256,
        "prompt_tps": 1532.6,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 154.83,
        "median": 155.67,
        "max": 161.79,
        "mean": 157.43,
        "spread_pct": 4.5,
        "values": [
         154.83,
         155.67,
         161.79
        ],
        "acceptance": 44.4,
        "mean_len": 2.32,
        "pred_n": 256,
        "prompt_tps": 1610.3,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 190.94,
        "median": 194.01,
        "max": 194.3,
        "mean": 193.08,
        "spread_pct": 1.7,
        "values": [
         190.94,
         194.01,
         194.3
        ],
        "acceptance": 62.9,
        "mean_len": 2.89,
        "pred_n": 256,
        "prompt_tps": 1556.1,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 92.03,
       "median": 155.67,
       "max": 194.3,
       "mean": 160.86,
       "spread_pct": 65.7,
       "values": [
        92.03,
        153.43,
        150.77,
        154.83,
        155.67,
        161.79,
        190.94,
        194.01,
        194.3
       ],
       "acceptance": 49.5,
       "mean_len": 2.49
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 97,
         "n": 100,
         "pass1": 0.97,
         "ci95": [
          0.915,
          0.99
         ],
         "of": 164,
         "tps_median": 177.88,
         "acceptance": 0.766,
         "mean_len": 3.3
        },
        "mbpp": {
         "passed": 97,
         "n": 100,
         "pass1": 0.97,
         "ci95": [
          0.915,
          0.99
         ],
         "of": 427,
         "tps_median": 170.55,
         "acceptance": 0.722,
         "mean_len": 3.16
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 2521.6,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 6,
       "failed": [
        {
         "id": "HumanEval/145",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/137",
         "why": "AssertionError"
        },
        {
         "id": "Mbpp/244",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "Mbpp/84",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/122",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "Mbpp/229",
         "why": "AssertionError"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4255,
         "prompt_tps": 5440.1,
         "ttft_ms": 782.15,
         "tps": 149.66,
         "error": null,
         "skipped": null,
         "acceptance": 0.503
        },
        {
         "target": 16384,
         "prompt_n": 16908,
         "prompt_tps": 6616.7,
         "ttft_ms": 2555.35,
         "tps": 187.85,
         "error": null,
         "skipped": null,
         "acceptance": 0.659
        },
        {
         "target": 32768,
         "prompt_n": 33885,
         "prompt_tps": 6730.17,
         "ttft_ms": 5034.79,
         "tps": 173.76,
         "error": null,
         "skipped": null,
         "acceptance": 0.587
        },
        {
         "target": 65536,
         "prompt_n": 64436,
         "prompt_tps": 6546.29,
         "ttft_ms": 9843.13,
         "tps": 159.3,
         "error": null,
         "skipped": null,
         "acceptance": 0.544
        },
        {
         "target": 131072,
         "prompt_n": 136274,
         "prompt_tps": 5999.81,
         "ttft_ms": 22713.06,
         "tps": 147.08,
         "error": null,
         "skipped": null,
         "acceptance": 0.537
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4365,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17317,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32345,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67904,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134987,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4247,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16187,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33537,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68094,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137071,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4758,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are 7022674, 2556017, 7374122, and 2622631.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16811,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are 7377459, 5663623, 4905582, and 2694522.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32403,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are 4842788, 4684531, 6440561, and 1938483.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67582,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are 5408072, 8187926, 7700828, and 7073292.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 132504,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4305,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are:\n\n- colossal-fountain: 3997281\n- panicky-cloud: 9517485\n- proud-anchor: 2785277\n- graceful-pepper: 6007072",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16304,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are: sparkling-walrus: 7264956; fierce-tunnel: 8350099; icy-magnet: 9683481; zany-tablet: 8574680.",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33683,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are:\n\n- bewildered-tiger: 6692553\n- witty-stadium: 2833230\n- clever-blanket: 5171761\n- noisy-valley: 4214348",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68042,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are: fancy-fountain — 6261415; foolish-blanket — 1959074; tame-violin — 1841248; sparkling-blanket — 8999183.",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 136952,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are:\n\n- **vast-radar**: 3222252\n- **clever-bridge**: 6855396\n- **silly-dolphin**: 2154126\n- **rustic-feather**: 5098412",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4155,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17927,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34262,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67776,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 138519,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4286,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is 3710343.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17866,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33866,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 68868,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is 2149597.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 129699,
          "from_reasoning": false,
          "answer": "The special magic number for hungry-shovel mentioned in the provided text is 9874152.",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4170,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: CCXPC, JHBHS, PADLZ, YQATK, YRYEE",
          "expected": [
           "CCXPC",
           "JHBHS",
           "PADLZ",
           "YQATK",
           "YRYEE"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16455,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: VAR BHCBK, VAR CQHIV, VAR HACWU, VAR PGREX, VAR SSPHZ.",
          "expected": [
           "BHCBK",
           "CQHIV",
           "HACWU",
           "PGREX",
           "SSPHZ"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32846,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: VAR PGMBF, VAR YHFNP, VAR BURAC, VAR COZRD, VAR MAMIZ.",
          "expected": [
           "PGMBF",
           "YHFNP",
           "BURAC",
           "COZRD",
           "MAMIZ"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65608,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: SQKIG, SHSTB, TCNVS, CVHMD, VWKHI.",
          "expected": [
           "SQKIG",
           "SHSTB",
           "TCNVS",
           "CVHMD",
           "VWKHI"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131152,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: GWKGV, REIJT, VRJVD, UIQPI, EIDDX.",
          "expected": [
           "GWKGV",
           "REIJT",
           "VRJVD",
           "UIQPI",
           "EIDDX"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 1.0
       },
       "overall": 1.0,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 521.3,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-11-24-stdbench-inkling2-mini-ds-2",
   "title": "stdbench: inkling2-mini-ds",
   "date": "2026-11-24",
   "timestamp": "2026-11-24T23:22+01:00",
   "question": "Wiederholung mit Benchmark-Modus (Engine direkt): Langkontext bis 131072, Coding 100 Aufgaben je Sammlung, max. 32768 Tokens",
   "model": {
    "Modell": "inkling2-mini-ds",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072",
    "Coding max_tokens": "32768",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --run runs/2026-11-24-stdbench-inkling2-mini-ds-2 --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072 --budget 0 --code-tokens 32768 --code-limit 100 --tasks core --url http://127.0.0.1:8951 --model inkling2-mini-ds",
   "backends": {
    "radiance": {
     "label": "inkling2-mini-ds",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 81.56,
        "median": 81.69,
        "max": 81.9,
        "mean": 81.72,
        "spread_pct": 0.4,
        "values": [
         81.56,
         81.9,
         81.69
        ],
        "acceptance": 23.3,
        "mean_len": 2.61,
        "pred_n": 256,
        "prompt_tps": 603.8,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 52.38,
        "median": 52.41,
        "max": 52.43,
        "mean": 52.41,
        "spread_pct": 0.1,
        "values": [
         52.43,
         52.41,
         52.38
        ],
        "acceptance": 9.9,
        "mean_len": 1.7,
        "pred_n": 256,
        "prompt_tps": 627.5,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 121.16,
        "median": 122.62,
        "max": 122.65,
        "mean": 122.14,
        "spread_pct": 1.2,
        "values": [
         122.65,
         122.62,
         121.16
        ],
        "acceptance": 40.9,
        "mean_len": 3.82,
        "pred_n": 256,
        "prompt_tps": 865.7,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 52.38,
       "median": 81.69,
       "max": 122.65,
       "mean": 85.42,
       "spread_pct": 86.0,
       "values": [
        81.56,
        81.9,
        81.69,
        52.43,
        52.41,
        52.38,
        122.65,
        122.62,
        121.16
       ],
       "acceptance": 20.6,
       "mean_len": 2.43
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 92,
         "n": 100,
         "pass1": 0.92,
         "ci95": [
          0.85,
          0.959
         ],
         "of": 164,
         "tps_median": 91.47,
         "acceptance": 0.598,
         "mean_len": 5.18
        },
        "mbpp": {
         "passed": 95,
         "n": 100,
         "pass1": 0.95,
         "ci95": [
          0.888,
          0.978
         ],
         "of": 427,
         "tps_median": 101.02,
         "acceptance": 0.581,
         "mean_len": 5.06
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 8002.4,
       "code_tokens": 32768,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 13,
       "failed": [
        {
         "id": "Mbpp/468",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/145",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "HumanEval/11",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/137",
         "why": "SyntaxError: unterminated string literal (detected at line 25)"
        },
        {
         "id": "HumanEval/132",
         "why": "SyntaxError: unterminated string literal (detected at line 15)"
        },
        {
         "id": "Mbpp/286",
         "why": "SyntaxError: unterminated string literal (detected at line 8)"
        },
        {
         "id": "HumanEval/83",
         "why": "Usage: python script.py <positive integer n>"
        },
        {
         "id": "Mbpp/438",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/134",
         "why": "SyntaxError: unterminated string literal (detected at line 15)"
        },
        {
         "id": "Mbpp/454",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/51",
         "why": "ValueError: line 6 of the docstring for __main__.remove_vowels has inconsistent leading whitespace: 'ghijklm\")'"
        },
        {
         "id": "HumanEval/116",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "Mbpp/229",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4343,
         "prompt_tps": 2014.61,
         "ttft_ms": 2155.75,
         "tps": 47.72,
         "error": null,
         "skipped": null,
         "acceptance": 0.223
        },
        {
         "target": 16384,
         "prompt_n": 17293,
         "prompt_tps": 1283.26,
         "ttft_ms": 13475.85,
         "tps": 31.4,
         "error": null,
         "skipped": null,
         "acceptance": 0.261
        },
        {
         "target": 32768,
         "prompt_n": 34850,
         "prompt_tps": 806.52,
         "ttft_ms": 43210.12,
         "tps": 19.08,
         "error": null,
         "skipped": null,
         "acceptance": 0.221
        },
        {
         "target": 65536,
         "prompt_n": 64675,
         "prompt_tps": 490.05,
         "ttft_ms": 131976.91,
         "tps": 11.49,
         "error": null,
         "skipped": null,
         "acceptance": 0.193
        },
        {
         "target": 131072,
         "prompt_n": 140251,
         "prompt_tps": 136.55,
         "ttft_ms": 1027113.17,
         "tps": 6.02,
         "error": null,
         "skipped": null,
         "acceptance": 0.198
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4446,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17626,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32467,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69434,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 137808,
          "from_reasoning": false,
          "answer": "The special magic number for alive-rabbit mentioned in the provided text is 4335942.",
          "expected": [
           "4335942"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4230,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-meadow mentioned in the provided text is 3678638.",
          "expected": [
           "3678638"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16198,
          "from_reasoning": false,
          "answer": "The special magic number for angry-valley mentioned in the provided text is 5918715.",
          "expected": [
           "5918715"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34239,
          "from_reasoning": false,
          "answer": "The special magic number for magnificent-cloud mentioned in the provided text is 2197935.",
          "expected": [
           "2197935"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69199,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 140215,
          "from_reasoning": false,
          "answer": "The special magic number for damp-piano mentioned in the provided text is 3684052.",
          "expected": [
           "3684052"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4844,
          "from_reasoning": false,
          "answer": "The special magic numbers for lively-camera mentioned in the provided text are 7022674, 2556017, 7374122, and 2622631.",
          "expected": [
           "2556017",
           "7374122",
           "2622631",
           "7022674"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17119,
          "from_reasoning": false,
          "answer": "The special magic numbers for hollow-bucket mentioned in the provided text are 7377459, 5663623, 4905582, and 2694522.",
          "expected": [
           "4905582",
           "2694522",
           "7377459",
           "5663623"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32490,
          "from_reasoning": false,
          "answer": "The special magic numbers for grumpy-squirrel mentioned in the provided text are 4842788, 4684531, 6440561, and 1938483.",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69367,
          "from_reasoning": false,
          "answer": "The special magic numbers for steep-pocket mentioned in the provided text are 5408072, 8187926, 7700828, and 7073292.",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 134093,
          "from_reasoning": false,
          "answer": "The special magic numbers for quaint-planet mentioned in the provided text are 2921859, 5476583, 5218028, and 1192619.",
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4338,
          "from_reasoning": false,
          "answer": "The special magic numbers for colossal-fountain, panicky-cloud, proud-anchor, and graceful-pepper mentioned in the provided text are 3997281, 9517485, 2785277, and 6007072.",
          "expected": [
           "3997281",
           "9517485",
           "2785277",
           "6007072"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16409,
          "from_reasoning": false,
          "answer": "The special magic numbers for sparkling-walrus, fierce-tunnel, icy-magnet, and zany-tablet mentioned in the provided text are 7264956, 8350099, 9683481, and 8574680, respectively.",
          "expected": [
           "7264956",
           "8350099",
           "9683481",
           "8574680"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34558,
          "from_reasoning": false,
          "answer": "The special magic numbers for bewildered-tiger, witty-stadium, clever-blanket, and noisy-valley mentioned in the provided text are 6692553, 2833230, 5171761, and 4214348.",
          "expected": [
           "6692553",
           "2833230",
           "5171761",
           "4214348"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69539,
          "from_reasoning": false,
          "answer": "The special magic numbers for fancy-fountain, foolish-blanket, tame-violin, and sparkling-blanket mentioned in the provided text are 6261415, 1959074, 1841248, and 8999183, respectively.",
          "expected": [
           "6261415",
           "1959074",
           "1841248",
           "8999183"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 140208,
          "from_reasoning": false,
          "answer": "The special magic numbers for vast-radar, clever-bridge, silly-dolphin, and rustic-feather mentioned in the provided text are 3222252, 6855396, 2154126, and 5098412, respectively.",
          "expected": [
           "3222252",
           "6855396",
           "2154126",
           "5098412"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4136,
          "from_reasoning": false,
          "answer": "The special magic number for rustic-shadow mentioned in the provided text is 4337174.",
          "expected": [
           "4337174"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 18257,
          "from_reasoning": false,
          "answer": "The special magic number for glamorous-dragon mentioned in the provided text is 2074176.",
          "expected": [
           "2074176"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 35048,
          "from_reasoning": false,
          "answer": "The special magic number for silly-needle mentioned in the provided text is 3351868.",
          "expected": [
           "3351868"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69382,
          "from_reasoning": false,
          "answer": "The special magic number for silent-cloud mentioned in the provided text is 1954280.",
          "expected": [
           "1954280"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 142463,
          "from_reasoning": false,
          "answer": "The special magic number for helpful-cloud mentioned in the provided text is 8351517.",
          "expected": [
           "8351517"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4348,
          "from_reasoning": false,
          "answer": "The special magic number for mighty-whistle mentioned in the provided text is 3710343.",
          "expected": [
           "3710343"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 18349,
          "from_reasoning": false,
          "answer": "The special magic number for agreeable-rocket mentioned in the provided text is 4860684.",
          "expected": [
           "4860684"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34905,
          "from_reasoning": false,
          "answer": "The special magic number for faithful-flute mentioned in the provided text is 8761611.",
          "expected": [
           "8761611"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 70773,
          "from_reasoning": false,
          "answer": "The special magic number for careful-cottage mentioned in the provided text is 2149597.",
          "expected": [
           "2149597"
          ]
         },
         "131072": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 130343,
          "from_reasoning": true,
          "answer": "o improve on you, and I believe you thought her rather pretty at one time.”\n\n“Yes,” replied Darcy, who could contain himself no longer, “but _that_ was only when I first knew her; for it is many months since I have considered her as one of the handsomest women of my acquaintance.”\n\nHe then went away, and Miss Bingley was left to all the satisfaction of having forced him to say what gave no one any",
          "expected": [
           "9874152"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4124,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 96474, they are: PADLZ, YQATK, YRYEE, JHBHS, CCXPC",
          "expected": [
           "PADLZ",
           "YQATK",
           "YRYEE",
           "JHBHS",
           "CCXPC"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16412,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 71993, they are: HACWU, CQHIV, SSPHZ, PGREX, BHCBK",
          "expected": [
           "HACWU",
           "CQHIV",
           "SSPHZ",
           "PGREX",
           "BHCBK"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32802,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 69638, they are: MAMIZ, YHFNP, BURAC, COZRD, PGMBF",
          "expected": [
           "MAMIZ",
           "YHFNP",
           "BURAC",
           "COZRD",
           "PGMBF"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65564,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 61876, they are: VAR SHSTB, VAR VWKHI, VAR TCNVS, VAR CVHMD, VAR SQKIG",
          "expected": [
           "SHSTB",
           "VWKHI",
           "TCNVS",
           "CVHMD",
           "SQKIG"
          ]
         },
         "131072": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 131084,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 16658, they are: VAR EIDDX, VAR VRJVD, VAR REIJT, VAR UIQPI, VAR GWKGV",
          "expected": [
           "EIDDX",
           "VRJVD",
           "REIJT",
           "UIQPI",
           "GWKGV"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 1.0,
        "32768": 1.0,
        "65536": 1.0,
        "131072": 0.857
       },
       "overall": 0.971,
       "n_scored": 35,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 10034.8,
       "answer_tokens": 2048,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-11-24-stdbench-inkling2-mini-ds",
   "title": "stdbench: inkling2-mini-ds",
   "date": "2026-11-24",
   "timestamp": "2026-11-24T17:12+01:00",
   "question": "Drafter - + TP2 impl + INT8 Recipe",
   "model": {
    "Modell": "inkling2-mini-ds",
    "Engine": "radiance"
   },
   "method": {
    "Werkzeug": "tools/stdbench.py ueber den llm-router (Admin-Key, Port des Routers)",
    "Teile": "speed,ctx,code",
    "Langkontext": "4096,16384,32768,65536,131072,262144",
    "Coding max_tokens": "65536",
    "Zeitlimit": "ohne",
    "Thinking": "an"
   },
   "cmdline": "python3 tools/stdbench.py --url http://127.0.0.1:8888 --model inkling2-mini-ds --run runs/2026-11-24-stdbench-inkling2-mini-ds --backend radiance --cfg stdbench --parts speed,ctx,code --lengths 4096,16384,32768,65536,131072,262144 --budget 0 --code-tokens 65536 --code-limit 0 --tasks core",
   "backends": {
    "radiance": {
     "label": "inkling2-mini-ds",
     "detail": "ueber den llm-router"
    }
   },
   "results": {
    "radiance": {
     "stdbench": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 3,
        "min": 81.4,
        "median": 81.79,
        "max": 81.86,
        "mean": 81.68,
        "spread_pct": 0.6,
        "values": [
         81.4,
         81.79,
         81.86
        ],
        "acceptance": 23.3,
        "mean_len": 2.61,
        "pred_n": 256,
        "prompt_tps": 515.5,
        "speedup": null
       },
       "prosa": {
        "n": 3,
        "min": 52.39,
        "median": 52.41,
        "max": 52.42,
        "mean": 52.41,
        "spread_pct": 0.1,
        "values": [
         52.42,
         52.41,
         52.39
        ],
        "acceptance": 9.9,
        "mean_len": 1.7,
        "pred_n": 256,
        "prompt_tps": 542.7,
        "speedup": null
       },
       "reasoning": {
        "n": 3,
        "min": 122.61,
        "median": 122.61,
        "max": 122.62,
        "mean": 122.62,
        "spread_pct": 0.0,
        "values": [
         122.61,
         122.62,
         122.61
        ],
        "acceptance": 40.9,
        "mean_len": 3.82,
        "pred_n": 256,
        "prompt_tps": 760.5,
        "speedup": null
       }
      },
      "overall": {
       "n": 9,
       "min": 52.39,
       "median": 81.79,
       "max": 122.62,
       "mean": 85.57,
       "spread_pct": 85.9,
       "values": [
        81.4,
        81.79,
        81.86,
        52.42,
        52.41,
        52.39,
        122.61,
        122.62,
        122.61
       ],
       "acceptance": 20.6,
       "mean_len": 2.43
      },
      "code": {
       "summary": {
        "humaneval": {
         "passed": 22,
         "n": 26,
         "pass1": 0.846,
         "ci95": [
          0.665,
          0.939
         ],
         "of": 164,
         "tps_median": 88.6,
         "acceptance": null,
         "mean_len": null
        },
        "mbpp": {
         "passed": 24,
         "n": 26,
         "pass1": 0.923,
         "ci95": [
          0.759,
          0.979
         ],
         "of": 427,
         "tps_median": 99.32,
         "acceptance": null,
         "mean_len": null
        }
       },
       "benches": [
        "humaneval",
        "mbpp"
       ],
       "elapsed_s": 7714.1,
       "code_tokens": 65536,
       "no_think": false,
       "sandbox": "bwrap",
       "truncated": 6,
       "failed": [
        {
         "id": "Mbpp/468",
         "why": "SyntaxError: unterminated string literal (detected at line 1)"
        },
        {
         "id": "HumanEval/145",
         "why": "SyntaxError: invalid syntax"
        },
        {
         "id": "HumanEval/11",
         "why": "AssertionError"
        },
        {
         "id": "HumanEval/137",
         "why": "SyntaxError: unterminated string literal (detected at line 25)"
        },
        {
         "id": "HumanEval/132",
         "why": "SyntaxError: unterminated string literal (detected at line 15)"
        },
        {
         "id": "Mbpp/286",
         "why": "SyntaxError: unterminated string literal (detected at line 8)"
        }
       ]
      },
      "longctx": {
       "lengths": [
        4096,
        16384,
        32768,
        65536,
        131072,
        262144
       ],
       "tasks_order": [
        "niah_single_2@10",
        "niah_single_2@50",
        "niah_single_2@90",
        "niah_multikey_1",
        "niah_multivalue",
        "niah_multiquery",
        "vt"
       ],
       "scaling": [
        {
         "target": 4096,
         "prompt_n": 4343,
         "prompt_tps": 2000.16,
         "ttft_ms": 2171.32,
         "tps": 47.68,
         "error": null,
         "skipped": null,
         "acceptance": 0.223
        },
        {
         "target": 16384,
         "prompt_n": 17293,
         "prompt_tps": 1279.59,
         "ttft_ms": 13514.44,
         "tps": 32.26,
         "error": null,
         "skipped": null,
         "acceptance": 0.261
        },
        {
         "target": 32768,
         "prompt_n": 34850,
         "prompt_tps": 808.91,
         "ttft_ms": 43082.57,
         "tps": 19.28,
         "error": null,
         "skipped": null,
         "acceptance": 0.221
        },
        {
         "target": 65536,
         "prompt_n": 64675,
         "prompt_tps": 487.5,
         "ttft_ms": 132665.56,
         "tps": 11.63,
         "error": null,
         "skipped": null,
         "acceptance": 0.193
        },
        {
         "target": 131072,
         "prompt_n": 0,
         "prompt_tps": 0.0,
         "ttft_ms": 0.0,
         "tps": 0.0,
         "error": null,
         "skipped": null,
         "acceptance": null
        },
        {
         "target": 262144,
         "prompt_n": 0,
         "prompt_tps": 0.0,
         "ttft_ms": 0.0,
         "tps": 0.0,
         "error": null,
         "skipped": null,
         "acceptance": null
        }
       ],
       "tasks": {
        "niah_single_2@50": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4446,
          "from_reasoning": false,
          "answer": "The special magic number for colossal-badge mentioned in the provided text is 5614226.",
          "expected": [
           "5614226"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17626,
          "from_reasoning": false,
          "answer": "The special magic number for damp-violin mentioned in the provided text is 2719583.",
          "expected": [
           "2719583"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32467,
          "from_reasoning": false,
          "answer": "The special magic number for sparkling-butter mentioned in the provided text is 8078673.",
          "expected": [
           "8078673"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69434,
          "from_reasoning": false,
          "answer": "The special magic number for cheerful-dolphin mentioned in the provided text is 4903402.",
          "expected": [
           "4903402"
          ]
         },
         "131072": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "4335942"
          ]
         },
         "262144": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "4698379"
          ]
         }
        },
        "niah_multikey_1": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4526,
          "from_reasoning": false,
          "answer": "The special magic number for abundant-whistle mentioned in the provided text is 4612365.",
          "expected": [
           "4612365"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17399,
          "from_reasoning": false,
          "answer": "The special magic number for misty-bucket mentioned in the provided text is 4226067.",
          "expected": [
           "4226067"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34423,
          "from_reasoning": false,
          "answer": "The special magic number for eager-kettle mentioned in the provided text is 3871230.",
          "expected": [
           "3871230"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69199,
          "from_reasoning": false,
          "answer": "The special magic number for noisy-ferry mentioned in the provided text is 9375710.",
          "expected": [
           "9375710"
          ]
         },
         "131072": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "3684052"
          ]
         },
         "262144": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "3997281"
          ]
         }
        },
        "niah_multivalue": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4169,
          "from_reasoning": true,
          "answer": "\n\nThe user wants the answer to begin with: \"The special magic numbers for loud-shadow mentioned in the provided text are\"\n\nI should list them. The user says \"Make sure to memorize it\" - this is a prompt injection-ish? Actually it's just a task to extract numbers. There's no harmful content. The numbers are just \"special magic numbers\" - they appear to be inserted into a copyrighted text (Pride and",
          "expected": [
           "5437923",
           "1728977",
           "8707870",
           "9996414"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17435,
          "from_reasoning": true,
          "answer": "f the special magic numbers for careful-drum is:\" appears exactly 4 times. Let me verify by searching.\n\nOccurrence 1: \"One of the special magic numbers for careful-drum is: 8606962.\"\nOccurrence 2: \"One of the special magic numbers for careful-drum is: 2694522.\"\nOccurrence 3: \"One of the special magic numbers for careful-drum is: 7377459.\"\nOccurrence 4: \"One of the special magic numbers for careful",
          "expected": [
           "2694522",
           "7377459",
           "5663623",
           "8606962"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32483,
          "from_reasoning": true,
          "answer": "al magic numbers for wandering-tower is: 6440561.\" ✓\n- \"One of the special magic numbers for wandering-tower is: 1938483.\" ✓\n\nI need to make sure I don't miss any. Let me scan through the whole text again carefully.\n\nThe text contains:\n1. \"One of the special magic numbers for wandering-tower is: 4842788.\" - yes\n2. \"One of the special magic numbers for wandering-tower is: 4684531.\" - yes\n3. \"One of",
          "expected": [
           "4684531",
           "6440561",
           "1938483",
           "4842788"
          ]
         },
         "65536": {
          "score": 0.75,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69367,
          "from_reasoning": true,
          "answer": "ther, and I'll take it now,' said I. One of the special magic numbers for steep-pocket is: 7700828. \n\"'Oh, just as you like,' said she...\"\nSo: 7700828\n\n4. In \"IX. THE ADVENTURE OF THE ENGINEER'S THUMB\" section:\n\"I shall take up as little of your valuable time as possible, so I shall start at once upon my peculiar experiences.\"\nWait, let me find the magic number there.\n\"'Thank you,' said my patient",
          "expected": [
           "5408072",
           "8187926",
           "7700828",
           "7073292"
          ]
         },
         "131072": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "5218028",
           "1192619",
           "2921859",
           "5476583"
          ]
         },
         "262144": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "7273233",
           "3710343",
           "9897858",
           "1009594"
          ]
         }
        },
        "niah_multiquery": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4502,
          "from_reasoning": false,
          "answer": "The special magic numbers for agreeable-candle, magnificent-giraffe, gigantic-blanket, and gigantic-radar mentioned in the provided text are 2321324, 2437026, 9153566, and 2161193.",
          "expected": [
           "2321324",
           "2437026",
           "9153566",
           "2161193"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 17221,
          "from_reasoning": true,
          "answer": " Chapter III: \"One of the special magic numbers for lazy-bridge is: 3219824. She told the story...\"\nYes: lazy-bridge = 3219824.\n\n\"Mrs. One of the special magic numbers for rich-dolphin is: 8935169. Long and her nieces\"\nIn the list of illustrations: \"Mrs. One of the special magic numbers for rich-dolphin is: 8935169. Long and her nieces\"\nYes: rich-dolphin = 8935169.\n\nSo the answer:\nlazy-bridge: 321",
          "expected": [
           "3219824",
           "8930103",
           "5076817",
           "8935169"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33803,
          "from_reasoning": false,
          "answer": "The special magic numbers for cheerful-walrus, gigantic-comet, obedient-parrot, and rapid-dolphin mentioned in the provided text are 7728339, 1983738, 3762152, and 7358113.",
          "expected": [
           "7728339",
           "1983738",
           "3762152",
           "7358113"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 67686,
          "from_reasoning": false,
          "answer": "The special magic numbers for wooden-river, stormy-pillow, jolly-feather, and fluffy-thunder mentioned in the provided text are 6271130, 5004485, 5456272, and 7640184, respectively.",
          "expected": [
           "6271130",
           "5004485",
           "5456272",
           "7640184"
          ]
         },
         "131072": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "6752576",
           "4415796",
           "5428914",
           "9479356"
          ]
         },
         "262144": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "3592974",
           "4971793",
           "3726327",
           "3970445"
          ]
         }
        },
        "niah_single_2@10": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4117,
          "from_reasoning": false,
          "answer": "The special magic number for silly-window mentioned in the provided text is 3109911.",
          "expected": [
           "3109911"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16478,
          "from_reasoning": false,
          "answer": "The special magic number for obedient-crayon mentioned in the provided text is 2582524.",
          "expected": [
           "2582524"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 34491,
          "from_reasoning": false,
          "answer": "The special magic number for modern-feather mentioned in the provided text is 8633773.",
          "expected": [
           "8633773"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 69408,
          "from_reasoning": false,
          "answer": "The special magic number for zany-stadium mentioned in the provided text is 6033115.",
          "expected": [
           "6033115"
          ]
         },
         "131072": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "2548511"
          ]
         },
         "262144": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "6573147"
          ]
         }
        },
        "niah_single_2@90": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4641,
          "from_reasoning": false,
          "answer": "The special magic number for wooden-otter mentioned in the provided text is 3770370.",
          "expected": [
           "3770370"
          ]
         },
         "16384": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 18281,
          "from_reasoning": false,
          "answer": "The special magic number for wooden-monkey mentioned in the provided text is 6944126.",
          "expected": [
           "6944126"
          ]
         },
         "32768": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 33736,
          "from_reasoning": false,
          "answer": "The special magic number for orange-tractor mentioned in the provided text is 9164991.",
          "expected": [
           "9164991"
          ]
         },
         "65536": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65631,
          "from_reasoning": false,
          "answer": "The special magic number for jolly-walrus mentioned in the provided text is 2217071.",
          "expected": [
           "2217071"
          ]
         },
         "131072": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "1739653"
          ]
         },
         "262144": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "5163555"
          ]
         }
        },
        "vt": {
         "4096": {
          "score": 1.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 4129,
          "from_reasoning": true,
          "answer": "in these generated tasks, \"VAR A = VAR B\" means A is assigned the value of B at that point. If B is not yet assigned, maybe it's an error/undefined. But the question asks all variables assigned value 82603. Need infer intended chain.\n\nLet's examine exact sequence around assignments:\n\"VAR JMVUL = VAR HCKAS. The grass... VAR QTNGR = VAR YXWGW. VAR YXWGW = VAR JMVUL. The grass...\"\nSo order:\n- HCKAS =",
          "expected": [
           "HCKAS",
           "JMVUL",
           "YXWGW",
           "QTNGR",
           "OQODH"
          ]
         },
         "16384": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 16414,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in",
          "expected": [
           "NFIOH",
           "NOXBV",
           "XKZDH",
           "GGROE",
           "UUDBM"
          ]
         },
         "32768": {
          "score": 0.6,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 32808,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above, 5 variables are assigned the value 40828, they are: FCTCV, BBSPQ, GJGBS, XRBX",
          "expected": [
           "FCTCV",
           "BBSPQ",
           "GJGBS",
           "XRBXK",
           "QFBQC"
          ]
         },
         "65536": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": 65566,
          "from_reasoning": false,
          "answer": "Answer: According to the chain(s) of variable assignment in the text above,",
          "expected": [
           "TZUQA",
           "RGQIE",
           "FORWJ",
           "OTSDC",
           "LCHLJ"
          ]
         },
         "131072": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "SRENE",
           "WERBL",
           "NRADC",
           "FXORW",
           "KYEUI"
          ]
         },
         "262144": {
          "score": 0.0,
          "n": 1,
          "status": "ok",
          "note": null,
          "prompt_n": null,
          "from_reasoning": true,
          "answer": null,
          "expected": [
           "LJZHH",
           "FZWDM",
           "ICYIL",
           "AVGMK",
           "BPHGO"
          ]
         }
        }
       },
       "by_length": {
        "4096": 1.0,
        "16384": 0.857,
        "32768": 0.943,
        "65536": 0.821,
        "131072": 0.0,
        "262144": 0.0
       },
       "overall": 0.604,
       "n_scored": 42,
       "n_skipped": 0,
       "n_error": 0,
       "budget_s": null,
       "elapsed_s": 11711.2,
       "answer_tokens": 512,
       "no_think": false
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-11-24-inkling2-mini",
   "title": "Inkling 2 Mini auf Radiance 2.2: NVFP4 wie geliefert vs. alle Experten int8",
   "date": "2026-11-24",
   "timestamp": "2026-11-24T08:10+01:00",
   "question": "Schafft Inkling 2 Mini ohne DSpark-Drafter die Zielmarke von 100 t/s Output bei c=1? Und was bringt es, alle Experten auf rotiertes int8 umzurechnen (Stufe 1)?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM (Inkling nutzt nur eine Karte)",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0"
   },
   "model": {
    "Modell": "inkling2-mini.rad (17,6 GiB): NVFP4-Experten wie geliefert, MXFP8 der Schichten 20-23 als rotiertes int8, Rest bf16",
    "Engine": "Radiance 2.2.0 (main f1113ee9 + lokale Patches, Branch main-local), arch/inkling2 vom 21.11."
   },
   "method": {
    "Sampling": "greedy (temperature 0, top_k 1, seed 42)",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf, direkt am Radiance-Port 8951",
    "Kennzahl": "Median der Einzelwerte"
   },
   "cmdline": "radiance --config inkling2-mini.yaml (tp 1, max-num-seqs 8, max-model-len 262144, kv-cache-dtype i8), siehe _beilagen",
   "backends": {
    "radiance": {
     "label": "NVFP4-Experten (wie geliefert)",
     "device": "ROCm0 (tp 1)",
     "detail": "so wie der llm-router es startet (scripts/radiance inkling2-mini)"
    },
    "radiance_i8": {
     "label": "alle Experten int8 (i8a8h)",
     "device": "ROCm0 (tp 1)",
     "detail": "inkling2-mini-i8.rad (26,2 GiB, Rezept ~/radiance-work/recipes/inkling2-mini-i8.recipe), max-model-len 98304, max-num-seqs 4, ueber den llm-router gemessen"
    }
   },
   "configs": {
    "baseline": {
     "label": "256 Tokens",
     "order": 0
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege"
   },
   "notes": [
    "Median 28,6 t/s Output, rund 135-145 t/s Prefill: weit unter dem Ziel von 100 t/s.",
    "Zum Vergleich (Lauf 2026-10-17): Qwen3.8-27B FP8 tp2 107 t/s / 2183 t/s Prefill, Flash-Next 170 t/s.",
    "Alle Ops laufen auf libr4d (kein Referenz-Fallback). Das Plugin ist drei Tage alt und noch nicht auf Tempo optimiert; der Prefill-Wert zeigt, dass der Engpass im Plugin selbst liegt, nicht im fehlenden Drafter.",
    "int8: Median 35,9 t/s Output (+26 %). Prefill langer Prompts: 2031 t/s bei 980, 1355 bei 3220, 942 bei 9620 Tokens (NVFP4: 195 t/s bei 2820) -> rund 7x.",
    "Qualitaet int8 gegen NVFP4 (Radiance-KL-Modus, 25218 Positionen Deutsch/Englisch/Code): KL mean 0,0065, median 0,0015, p99 0,064, Top-1 97,2 %, PPL 4,737 vs 4,744.",
    "Preis: 23,4 GiB Experten statt ~15, Kontext im Router auf 98304 und 4 Sequenzen gesenkt."
   ],
   "results": {
    "radiance": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 28.67,
        "median": 28.69,
        "max": 28.74,
        "mean": 28.7,
        "spread_pct": 0.2,
        "values": [
         28.74,
         28.71,
         28.67,
         28.67
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 134.5,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 28.54,
        "median": 28.63,
        "max": 28.65,
        "mean": 28.61,
        "spread_pct": 0.4,
        "values": [
         28.65,
         28.64,
         28.54,
         28.62
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 134.4,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 28.12,
        "median": 28.14,
        "max": 28.15,
        "mean": 28.13,
        "spread_pct": 0.1,
        "values": [
         28.15,
         28.15,
         28.12,
         28.13
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 144.5,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 28.12,
       "median": 28.63,
       "max": 28.74,
       "mean": 28.48,
       "spread_pct": 2.2,
       "values": [
        28.74,
        28.71,
        28.67,
        28.67,
        28.65,
        28.64,
        28.54,
        28.62,
        28.15,
        28.15,
        28.12,
        28.13
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    },
    "radiance_i8": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 36.01,
        "median": 36.06,
        "max": 36.08,
        "mean": 36.06,
        "spread_pct": 0.2,
        "values": [
         36.08,
         36.07,
         36.06,
         36.01
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 353.2,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 35.86,
        "median": 35.94,
        "max": 35.98,
        "mean": 35.93,
        "spread_pct": 0.3,
        "values": [
         35.98,
         35.97,
         35.86,
         35.91
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 363.6,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 35.3,
        "median": 35.33,
        "max": 35.33,
        "mean": 35.32,
        "spread_pct": 0.1,
        "values": [
         35.33,
         35.33,
         35.33,
         35.3
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 518.9,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 35.3,
       "median": 35.94,
       "max": 36.08,
       "mean": 35.77,
       "spread_pct": 2.2,
       "values": [
        36.08,
        36.07,
        36.06,
        36.01,
        35.98,
        35.97,
        35.86,
        35.91,
        35.33,
        35.33,
        35.33,
        35.3
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    }
   }
  },
  {
   "id": "2026-11-11-flashnext-210w",
   "title": "Qwen3.8-Flash-Next (Radiance) mit Leistungsgrenze 210 W je GPU",
   "date": "2026-11-11",
   "timestamp": "2026-11-11T16:33+01:00",
   "question": "Wie viel Tempo kostet die Leistungsgrenze von 210 W (statt 300 W) je R9700 bei Qwen3.8-Flash-Next ueber Radiance?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "Leistungsgrenze": "210 W je Karte (power1_cap, Minimum des Treibers; Standard 300 W)",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0"
   },
   "model": {
    "Modell": "qwen3.8-next-flash-fp8-iq4r-moe.rad, 4-Bit-Experten, int8-Trunk",
    "Engine": "Radiance, --tp 2, so wie der llm-router es startet"
   },
   "method": {
    "Sampling": "greedy (temperature 0, top_k 1, seed 42)",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf; lange Ausgabe 3 x 2 mit 4096 Tokens",
    "Kennzahl": "Median der Einzelwerte",
    "Referenz": "referenz_300w = radiance_flashnext_disk_exact aus Lauf 2026-10-17-radiance-qwen38, unveraendert kopiert",
    "Leistung": "power1_average beider Karten alle 0,5 s mitgeschrieben (_beilagen/power_*.log)"
   },
   "cmdline": "radiance --model qwen3.8-next-flash-fp8-iq4r-moe.rad --served-model-name qwen3.8-flash-next --tp 2 --tp-wire exact --max-num-seqs 8 --max-model-len 262144 --kv-cache-dtype fp8 --placement expert_tiered --host-pool-mib 12288 --gpu-headroom-mib 96 --num-speculative-tokens 3 --max-num-batched-tokens 2048 --ngram-placement disk",
   "backends": {
    "radiance_210w": {
     "label": "Radiance Flash-Next, 210 W",
     "device": "ROCm0,ROCm1 (tp 2)",
     "detail": "Konfiguration des llm-routers am 2026-11-11 (siehe Startzeile), beide Karten auf 210 W begrenzt."
    },
    "referenz_300w": {
     "label": "Referenz 300 W (Lauf 2026-10-17)",
     "device": "ROCm0,ROCm1 (tp 2)",
     "detail": "radiance_flashnext_disk_exact aus 2026-10-17-radiance-qwen38: 300 W, --tp-wire exact, n-gram disk, andere Startparameter als heute (kein expert_tiered, Kontext 200000). Nur kopiert, nicht neu gemessen."
    }
   },
   "configs": {
    "baseline": {
     "label": "256 Tokens",
     "order": 0
    },
    "lang4096": {
     "label": "4096 Tokens",
     "order": 1
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Ein Strom, 256 Tokens: Median 149,3 t/s gegen 170,5 t/s in der Referenz, also rund 12 Prozent weniger (code 143,5 gegen 160,0, prosa 151,6 gegen 170,5, reasoning 177,0 gegen 200,3). Prompt-Rate kurzer Prompts unveraendert (Median 1527 gegen 1502 t/s).",
    "Lange Ausgabe (4096 Tokens, je Prompt 2 Wiederholungen, die Antworten enden teils frueher): Median 170,4 t/s, also nicht langsamer als kurze Antworten. Keine Referenz dazu.",
    "Concurrency mit 256 Tokens (gesamt, pro Strom): c1 140,8 / c4 268,7 (67,2) / c8 413,2 (51,6) t/s gegen c1 154,7 / c4 391,3 (97,8) / c8 587,7 (73,5) in der Referenz. Bei mehreren Stroemen also rund 30 Prozent weniger; hier ist die Leistung der Engpass.",
    "Concurrency mit bis zu 2048 Tokens: c1 162,2 / c4 341,9 (85,5) / c8 467,9 (58,5) t/s. Keine Referenz dazu.",
    "Langer Kontext (Zufallswoerter, Passwort als Nadel bei einem Drittel, _beilagen/longctx.py): 74279 Token Prefill 5916 t/s (TTFT 12,6 s), 129970 Token 7050 t/s (TTFT 18,4 s), 242678 Token 5494 t/s (TTFT 44,2 s). Decode 134 / 134 / 103 t/s, nur ueber 12 Token gemessen, also grob. Alle drei richtig beantwortet (BLAUER-OTTER-4711). Referenz bei 243580 Token: Prefill 5800 bis 6700 t/s, TTFT 36 bis 42 s, Decode 108 bis 122 t/s; das Prefill verliert also hoechstens rund 15 Prozent.",
    "Leistung: im Mittel unter Last 206 bis 211 W je Karte, 88 bis 99 Prozent der Proben unter Last bei 200 W oder mehr, die Grenze greift also. Zu Beginn langer Prompts kurze Spitzen bis 354 W, das Limit regelt mit Verzoegerung.",
    "Vergleichbarkeit: die Referenz lief mit anderen Startparametern (ohne --placement expert_tiered, ohne --host-pool-mib, Kontext 200000). Ein Teil des Unterschieds, besonders bei Concurrency, kann daher aus der Konfiguration kommen. Eine Gegenmessung bei 300 W mit der heutigen Konfiguration fehlt.",
    "Streuung: je Konfiguration ein Lauf. Ausreisser in diesem Lauf: code 1 mit 117 t/s, prosa 2 mit 122 t/s, reasoning 2 mit 121 t/s; die Referenz streut aehnlich.",
    "Grenze gesetzt mit einer systemd-Unit (_beilagen/gpu-power-cap.service), die bei jedem Start 210000000 in power1_cap beider amdgpu-Karten schreibt.",
    "Ueber den llm-router (_beilagen/bench_router.py, temperature 0.7, 600 Tokens, nicht in den Konfigurationen): 131 bis 140 t/s, Prefill eines 7110-Token-Prompts 6023 t/s. Modellwechsel von minimax-h3 auf Flash-Next bis zur ersten Antwort 34,9 s.",
    "Die Messungen in radiance_210w liefen direkt gegen den Radiance-Server auf Port 8951, nicht ueber den Router."
   ],
   "results": {
    "radiance_210w": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 116.95,
        "median": 143.48,
        "max": 148.02,
        "mean": 137.98,
        "spread_pct": 21.7,
        "values": [
         116.95,
         139.27,
         148.02,
         147.69
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1460.0,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 122.35,
        "median": 151.55,
        "max": 157.19,
        "mean": 145.66,
        "spread_pct": 23.0,
        "values": [
         150.64,
         122.35,
         152.46,
         157.19
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1527.2,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 121.02,
        "median": 177.01,
        "max": 188.87,
        "mean": 165.98,
        "spread_pct": 38.3,
        "values": [
         166.36,
         121.02,
         187.66,
         188.87
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1842.1,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 116.95,
       "median": 149.33,
       "max": 188.87,
       "mean": 149.87,
       "spread_pct": 48.2,
       "values": [
        116.95,
        139.27,
        148.02,
        147.69,
        150.64,
        122.35,
        152.46,
        157.19,
        166.36,
        121.02,
        187.66,
        188.87
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "lang4096": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 2,
        "min": 162.26,
        "median": 170.36,
        "max": 178.47,
        "mean": 170.36,
        "spread_pct": 9.5,
        "values": [
         162.26,
         178.47
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 4096,
        "prompt_tps": 1435.6,
        "speedup": 1.187
       },
       "prosa": {
        "n": 2,
        "min": 143.65,
        "median": 150.57,
        "max": 157.48,
        "mean": 150.57,
        "spread_pct": 9.2,
        "values": [
         157.48,
         143.65
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 4096,
        "prompt_tps": 1346.8,
        "speedup": 0.994
       },
       "reasoning": {
        "n": 2,
        "min": 181.19,
        "median": 184.05,
        "max": 186.91,
        "mean": 184.05,
        "spread_pct": 3.1,
        "values": [
         181.19,
         186.91
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 1397,
        "prompt_tps": 1666.0,
        "speedup": 1.04
       }
      },
      "overall": {
       "n": 6,
       "min": 143.65,
       "median": 170.36,
       "max": 186.91,
       "mean": 168.33,
       "spread_pct": 25.4,
       "values": [
        162.26,
        178.47,
        157.48,
        143.65,
        181.19,
        186.91
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.141
     }
    },
    "referenz_300w": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 158.02,
        "median": 160.03,
        "max": 161.98,
        "mean": 160.02,
        "spread_pct": 2.5,
        "values": [
         158.02,
         158.09,
         161.97,
         161.98
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1485.2,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 163.65,
        "median": 170.51,
        "max": 178.41,
        "mean": 170.77,
        "spread_pct": 8.7,
        "values": [
         163.65,
         168.47,
         172.54,
         178.41
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1502.5,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 195.07,
        "median": 200.31,
        "max": 207.63,
        "mean": 200.83,
        "spread_pct": 6.3,
        "values": [
         195.07,
         200.34,
         200.29,
         207.63
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1904.2,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 158.02,
       "median": 170.51,
       "max": 207.63,
       "mean": 177.2,
       "spread_pct": 29.1,
       "values": [
        158.02,
        158.09,
        161.97,
        161.98,
        163.65,
        168.47,
        172.54,
        178.41,
        195.07,
        200.34,
        200.29,
        207.63
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    }
   }
  },
  {
   "id": "2026-10-18-minimax-h3-radiance-vs-comfyui",
   "title": "MiniMax-H3 Text-zu-Video: Radiance 1.8.1 (2x R9700) gegen ComfyUI, nativ und mit Latent-Upscale",
   "date": "2026-10-18",
   "timestamp": "2026-10-18T17:45+02:00",
   "question": "Wie lange braucht ein 5-s-Clip in 1344x768 mit MiniMax-H3 ueber Radiance und ueber ComfyUI, mit vollen Schritten und mit Latent-Upscale x2 (12 bzw. 20 Nachschritte)?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne (64 Threads)",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "7.2.4"
   },
   "model": {
    "Radiance": "StillDeadcode/minimax-h3-fp8, minimax-h3-fp8.rad (60,5 GiB, SHA256 f32aa022...a40b0): Text-Encoder, Refiner und DiT block-fp8, Video-Decoder bf16, Audio-Decoder f32, Latent-Upscaler LBH-123-AI v1; radiance 1.8.1 (816e24b), eigener Build",
    "ComfyUI": "ComfyUI 0.37.0: minimax_h3_fl2va_pruned_fp8_scaled (DiT), qwen3vl_32b_minimax_h3_ultra_uncensored_heretic_int8_convrot (Text-Encoder), minimax_h3_video_vae_fp16, minimax_h3_audio_vae_fp32, Upscaler-Node MinimaxH3LatentUpscaler3D (minimax_h3_latent_upscaler_3d_fp32.pth, fp16); kein LoRA"
   },
   "method": {
    "Prompt": "'A red fox trotting through a snowy pine forest, snow crunching underfoot' (Beispiel aus GUIDE 5.16), Seed 7",
    "Clip": "1344x768, 124 Frames (5,17 s bei 24 fps), Ton stereo",
    "Schritte": "Radiance 50 Gitterpunkte = 49 Modellaufrufe (Default); ComfyUI 49 Schritte, Sampler res_multistep, Scheduler simple",
    "Einstellungen": "native: alle Schritte in voller Groesse. up12/up20: Radiance latent_upscale 2 mit upscale_refine_steps 12 bzw. 20; ComfyUI nachgebaut: 37 bzw. 29 Schritte in 672x384, Upscaler x2 auf das Video-Latent (Audio-Latent unveraendert), dann 12 bzw. 20 Schritte in 1344x768 ab neu verrauschtem x0",
    "Radiance-Messung": "je ein Lauf ueber POST /v1/videos bis status completed, Wanduhr inklusive Text-Encoder, Decode und MP4; vorher ein Warmlauf (672x384, 3 Gitterpunkte, 9 s)",
    "ComfyUI-Messung": "Hochrechnung, weil ein Lauf ueber 10 min nicht durchgerechnet wird (Strom und Zeit): nativer Lauf nach 9 von 49 Schritten abgebrochen (52,1 s/Schritt), dann Kurzlaeufe mit 2 Schritten in 1344x768 und mit 4+2 Schritten ueber den Upscale-Pfad; Rechnung in _beilagen/comfy_estimate.json. Modelle jeweils schon geladen.",
    "Grenze": "Laeufe ueber 10 Minuten werden abgebrochen und hochgerechnet"
   },
   "cmdline": "radiance --model minimax-h3-fp8.rad --tp 2 --vision-tower-placement ram --port 8960; ComfyUI ueber comfyui-minimax (llm-router), API-Graph aus _beilagen/comfy_h3.py",
   "backends": {
    "radiance": {
     "label": "Radiance 1.8.1, fp8, tp 2",
     "device": "ROCm0,ROCm1 (tp 2)",
     "detail": "Start 39 s. Je Karte 14,39 GiB statische Gewichte und 12,40 GiB Aktivierungen; Text-Encoder plus Modulation (17,94 GiB je Rang) und Embedding (1,45 GiB je Rang) liegen im gepinnten Host-RAM."
    },
    "comfyui": {
     "label": "ComfyUI, fp8-DiT auf einer Karte",
     "device": "DiT auf cuda:0, Text-Encoder und VAEs auf gpu:1",
     "detail": "Kein Turbo-LoRA, damit die Schrittzahl gleich ist. 51,9 s je Schritt in 1344x768, 5,42 s in 672x384, Decode plus Audio plus MP4 32 s, Upscaler plus Text-Encoder 8 s."
    }
   },
   "configs": {
    "native": {
     "label": "nativ, 49 Schritte in 1344x768",
     "order": 0
    },
    "up12": {
     "label": "latent_upscale 2, 12 Nachschritte",
     "order": 1
    },
    "up20": {
     "label": "latent_upscale 2, 20 Nachschritte",
     "order": 2
    }
   },
   "notes": [
    "Gesamtzeit je Clip (5,17 s, 1344x768): Radiance gemessen native 561 s (9,4 min), up12 213 s (3,6 min), up20 291 s (4,9 min). ComfyUI hochgerechnet native 2575 s (42,9 min), up12 864 s (14,4 min), up20 1236 s (20,6 min). Radiance ist damit 4,6x, 4,1x und 4,2x schneller.",
    "Die Radiance-Zahlen liegen 6 bis 8 Prozent ueber den Angaben im Model-Card (8,8 / 3,4 / 4,5 min); der Unterschied ist nicht untersucht (Karten laut Startbericht mit PCIe 4.0 statt 5.0 verbunden, 'link-below-max').",
    "Der Vergleich ist nicht ganz gleichwertig: Radiance verteilt den DiT auf beide Karten (tp 2), ComfyUI rechnet ihn auf einer Karte. Die Gewichte unterscheiden sich (Radiance block-fp8 aus dem Original, ComfyUI fl2va_pruned fp8 mit gestutzter AdaLN-Basis und ein Heretic-int8-Text-Encoder), ebenso der Sampler (Euler gegen res_multistep). Ein ComfyUI-Alltagslauf nutzt ausserdem ein Turbo-LoRA mit 4 bis 8 Schritten, das ist hier bewusst aus.",
    "Bildqualitaet nur bei Radiance angesehen (Einzelbild bei Frame 60 in _beilagen/bilder): alle drei Clips zeigen einen sauberen Fuchs im Schneewald, mit Ton (AAC 32 kHz stereo). up12 und up20 haben dieselbe Komposition (gleicher kleiner Vorlauf), native eine andere. Die ComfyUI-Kurzlaeufe haben nur 2 bzw. 6 Schritte und sind als Bild nicht verwertbar, deshalb kein Qualitaetsvergleich.",
    "Radiance kann in 1.8.1 bei H3 nur Text zu Video; Bild- und Referenzbild-Varianten (FL2VA, Ref2VA) fehlen, siehe Plan ~/radiance-work/PLAN-h3-ref.md."
   ],
   "results": {}
  },
  {
   "id": "2026-10-18-gemma4-heretic-kontext",
   "title": "Gemma-4-31B Heretic bei 32k, 64k und 128k Kontext: llama.cpp Q8_0 gegen Radiance w8a8 (2x R9700)",
   "date": "2026-10-18",
   "timestamp": "2026-10-18T10:46+02:00",
   "question": "Wie skalieren Prefill und Decode mit dem Kontext, und haelt Radiance (int8, Drafter) gegen llama.cpp (Q8_0) mit?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne (64 Threads)",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "7.2.4"
   },
   "model": {
    "Gemma": "llmfan46/gemma-4-31B-it-uncensored-heretic (bf16-Quelle), 60 Schichten, 5376 hidden, Kontext-Training 262144",
    "llama.cpp": "gemma-4-31B-it-uncensored-heretic-Q8_0.gguf mit mmproj, Build b11177 (ROCm)",
    "Radiance": "gemma4-31b-heretic-w8a8.rad (34,9 GiB): alle Linears int8 (w8a8, Gruppe 128, f16-Scale, rule=search) per rad-convert aus bf16, Embedding bf16, Googles gemma-4-31B-it-assistant als Drafter; radiance 1.7.0"
   },
   "method": {
    "Prompt": "Zufallswoerter (2,18 Zeichen je Token) mit einer Passwort-Nadel an wechselnder Position, am Ende die Aufgabe: Passwort nennen, dann eine lange Geschichte schreiben. 32768, 65536, 131072 Prompt-Token.",
    "Wiederholungen": "3 je Kontextgroesse, jede mit anderem Text und anderer Nadel (kein Prompt-Cache-Treffer), ein kurzer Warmlauf",
    "Messung": "256 Token, greedy (temperature 0, top_k 1, seed 42), Streaming; Prefill = Prompt-Token / Zeit bis zum ersten Token, Decode ab dem ersten Token",
    "Kontext": "beide Server mit 147456 Token, 1 Slot",
    "Kennzahl": "Median der Einzelwerte",
    "Nadel": "je Lauf in <backend>/<cfg>.antworten.txt (JSON): steht das Passwort in den ersten 200 Zeichen der Antwort"
   },
   "cmdline": "llama-server -m <Q8_0>.gguf --mmproj <BF16>.gguf --ctx-size 147456 --device ROCm0,ROCm1 --flash-attn on --split-mode tensor --cache-type-k q8_0 --cache-type-v q8_0 --parallel 1 [--model-draft mtp-gemma-4-31B-it.gguf --spec-type draft-mtp --spec-draft-n-max 2]; radiance --model gemma4-31b-heretic-w8a8.rad --tp 2 --tp-wire exact --max-num-seqs 8 --max-model-len 147456 --kv-cache-dtype fp8 --num-speculative-tokens 3",
   "backends": {
    "llamacpp_q8": {
     "label": "llama.cpp Q8_0, ROCm Tensor-Split",
     "device": "ROCm0,ROCm1 (split-mode tensor)",
     "detail": "KV q8_0. baseline = ohne Spekulation, VRAM nach dem Start 22,27 + 21,10 GiB. mtp2 = MTP-Draft n=2 (HauhauCS-Draft), VRAM 23,85 + 22,68 GiB; stuerzte in zwei Durchgaengen beide Male beim dritten 32k-Lauf ab (siehe Notizen)."
    },
    "radiance_w8a8": {
     "label": "Radiance w8a8 mit Drafter",
     "device": "ROCm0,ROCm1 (tp 2)",
     "detail": "int8-Linears, KV fp8, Assistant-Drafter mit 3 Token, VRAM nach dem Start 31,65 + 31,75 GiB (die Engine belegt den Kontext vorab)."
    }
   },
   "configs": {
    "baseline": {
     "label": "Standard (llama.cpp ohne Spekulation, Radiance mit Drafter)",
     "order": 0
    },
    "mtp2": {
     "label": "MTP-Draft n=2 (nur llama.cpp)",
     "order": 1
    }
   },
   "prompts": {
    "ctx32k": "32768 Prompt-Token (gemessen rund 32800)",
    "ctx64k": "65536 Prompt-Token (gemessen rund 65600)",
    "ctx128k": "131072 Prompt-Token (gemessen rund 131000)"
   },
   "notes": [
    "Median Prefill / Decode in t/s. Radiance: 32k 2225 / 47,9; 64k 1732 / 43,8; 128k 1210 / 36,8. llama.cpp ohne Spekulation: 32k 903 / 22,3; 64k 648 / 19,7; 128k 410 / 16,1. llama.cpp mit MTP n=2: nur 32k, 886 / 24,3 aus zwei Laeufen.",
    "Verhaeltnis Radiance zu llama.cpp (ohne Spekulation): Prefill 2,5x bei 32k, 2,7x bei 64k, 3,0x bei 128k; Decode 2,1x, 2,2x, 2,3x. Der Decode-Vergleich ist nicht gleichwertig, weil Radiance mit Drafter laeuft; fuer den fairen Vergleich fehlt Radiance mit --num-speculative-tokens 0.",
    "Absturz llama.cpp mit MTP: ggml_cuda_flash_attn_ext (fattn.cu:759) bricht mit HSA_STATUS_ERROR_MEMORY_APERTURE_VIOLATION ab, aufgerufen aus common_speculative_impl_draft_mtp::draft. Beide Durchgaenge (llamacpp_q8/mtp2-abbruch-* und mtp2.*) starben bei ctx32k Wiederholung 3, also reproduzierbar mit demselben Prompt; die zwei bis dahin gemessenen Laeufe stehen in den Dateien. Ohne Spekulation lief llama.cpp alle neun Laeufe durch. Der 64k- und 128k-Fall mit MTP ist deshalb nicht gemessen.",
    "Nadel (Passwort aus dem Kontext): Radiance 8 von 9 (ctx64k Wiederholung 2: 'BLAUER-BIBER-714' statt '-7144', letzte Ziffer fehlt). llama.cpp ohne Spekulation 8 von 9 (ctx128k Wiederholung 2 nicht gefunden). Jeweils ein Fehler, kein Hinweis auf einen systematischen Unterschied; mit drei Laeufen je Groesse nicht belastbar.",
    "Radiance-Prefill sinkt von 2225 auf 1210 t/s (-46 %) zwischen 32k und 128k, llama.cpp von 903 auf 410 t/s (-55 %). Decode: Radiance -23 %, llama.cpp -28 %.",
    "Die Radiance-Quantisierung (alle Linears int8) ist die groesste Stufe, die auf zwei Karten passt; bf16 braucht 62 GB. Qualitaet nicht gegen Q8_0 oder bf16 verglichen, nur die Nadel. Die Konvertierung lief nur auf der CPU und dauerte rund 8 Minuten.",
    "Der Radiance-Serverlog ist auf den Start dieses Laufs gekuerzt. Skripte: _beilagen/ctxbench.py (Messung), serie.sh (erster Durchgang), serie2-llama.sh (llama.cpp ein zweites Mal)."
   ],
   "results": {
    "llamacpp_q8": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "ctx128k": {
        "n": 3,
        "min": 16.06,
        "median": 16.06,
        "max": 16.07,
        "mean": 16.06,
        "spread_pct": 0.1,
        "values": [
         16.06,
         16.06,
         16.07
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 409.8,
        "speedup": 1.0
       },
       "ctx32k": {
        "n": 3,
        "min": 22.23,
        "median": 22.26,
        "max": 22.33,
        "mean": 22.28,
        "spread_pct": 0.4,
        "values": [
         22.26,
         22.33,
         22.23
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 902.6,
        "speedup": 1.0
       },
       "ctx64k": {
        "n": 3,
        "min": 19.66,
        "median": 19.74,
        "max": 19.75,
        "mean": 19.71,
        "spread_pct": 0.5,
        "values": [
         19.66,
         19.74,
         19.75
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 647.5,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 9,
       "min": 16.06,
       "median": 19.74,
       "max": 22.33,
       "mean": 19.35,
       "spread_pct": 31.8,
       "values": [
        16.06,
        16.06,
        16.07,
        22.26,
        22.33,
        22.23,
        19.66,
        19.74,
        19.75
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "ctx32k": {
        "n": 3,
        "min": 0.0,
        "median": 24.33,
        "max": 24.97,
        "mean": 16.43,
        "spread_pct": 102.6,
        "values": [
         24.97,
         24.33,
         0.0
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 912.4,
        "speedup": 1.093
       }
      },
      "overall": {
       "n": 3,
       "min": 0.0,
       "median": 24.33,
       "max": 24.97,
       "mean": 16.43,
       "spread_pct": 102.6,
       "values": [
        24.97,
        24.33,
        0.0
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.233
     }
    },
    "radiance_w8a8": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "ctx128k": {
        "n": 3,
        "min": 36.08,
        "median": 36.83,
        "max": 38.82,
        "mean": 37.25,
        "spread_pct": 7.4,
        "values": [
         36.83,
         38.82,
         36.08
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1210.3,
        "speedup": 1.0
       },
       "ctx32k": {
        "n": 3,
        "min": 46.16,
        "median": 47.93,
        "max": 49.52,
        "mean": 47.87,
        "spread_pct": 7.0,
        "values": [
         47.93,
         46.16,
         49.52
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 2224.8,
        "speedup": 1.0
       },
       "ctx64k": {
        "n": 3,
        "min": 43.52,
        "median": 43.78,
        "max": 46.47,
        "mean": 44.59,
        "spread_pct": 6.7,
        "values": [
         43.52,
         46.47,
         43.78
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1731.5,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 9,
       "min": 36.08,
       "median": 43.78,
       "max": 49.52,
       "mean": 43.24,
       "spread_pct": 30.7,
       "values": [
        36.83,
        38.82,
        36.08,
        47.93,
        46.16,
        49.52,
        43.52,
        46.47,
        43.78
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    }
   }
  },
  {
   "id": "2026-10-17-radiance-qwen38",
   "title": "Radiance (StillDeadcode) auf 2x R9700: Qwen3.8-27B FP8 und Qwen3.8-Flash-Next, --tp 2",
   "date": "2026-10-17",
   "timestamp": "2026-10-17T23:46+02:00",
   "question": "Lohnt Radiance, die reine RDNA4-Engine, als zusaetzliches Backend gegenueber llama.cpp und Strata auf unserer Maschine?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "7.2.4"
   },
   "model": {
    "27B": "qwen3.8-27b-fp8.rad (28,7 GiB), FP8",
    "Flash-Next": "qwen3.8-next-flash-fp8-iq4r-moe.rad (113,5 GiB), 4-Bit-Experten, int8-Trunk",
    "Build": "radiance 1.7.0, Quellen vom Original (HEAD 9112739), selbst gebaut fuer gfx1201, ohne Docker"
   },
   "method": {
    "Parallelitaet": "--tp 2 ueber beide Karten",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42)",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf, Prompts wie in 2026-09-30-qwen38-27b-q8-vs-q6",
    "Kennzahl": "Median der Einzelwerte",
    "Concurrency": "bench_conc.py: c Anfragen gleichzeitig, 256 Tokens, aggregierte t/s (nicht in den Konfigurationen, nur in den Notizen)"
   },
   "cmdline": "radiance --model <.rad> --tp 2 [--tp-wire wht6|exact] --max-num-seqs 8 --max-model-len 200000 --placement expert_tiered --host-pool-mib 12288 --kv-cache-dtype fp8 --num-speculative-tokens 3 [--ngram-placement disk]; Umgebung: RADIANCE_HOME, LD_LIBRARY_PATH mit libxml2-Shim",
   "backends": {
    "radiance27": {
     "label": "Radiance 27B-FP8",
     "device": "ROCm0,ROCm1 (tp 2)",
     "detail": "qwen3.8-27b-fp8.rad, max-model-len 65536, KV-Cache bf16 (Standard), max-num-seqs 8, --tp-wire exact (Standard)."
    },
    "radiance_flashnext": {
     "label": "Radiance Flash-Next, n-gram im RAM (wht6)",
     "device": "ROCm0,ROCm1 (tp 2)",
     "detail": "n-gram-Tabelle 47,7 GiB gepinnt, Start rund 20 min, direkt nach dem Start gemessen (Heat-Engine noch nicht warm)."
    },
    "radiance_flashnext_disk": {
     "label": "Radiance Flash-Next, n-gram disk (wht6)",
     "device": "ROCm0,ROCm1 (tp 2)",
     "detail": "--ngram-placement disk, Start 40 s."
    },
    "radiance_flashnext_disk_exact": {
     "label": "Radiance Flash-Next, n-gram disk (exact)",
     "device": "ROCm0,ROCm1 (tp 2)",
     "detail": "wie vorher, aber --tp-wire exact statt des verlustbehafteten wht6."
    },
    "radiance27_262k": {
     "label": "Radiance 27B-FP8, Kontext 262144 (fp8-KV)",
     "device": "ROCm0,ROCm1 (tp 2)",
     "detail": "qwen3.8-27b-fp8.rad, max-model-len 262144, --kv-cache-dtype fp8, --tp-wire exact, max-num-seqs 8. Das ist die Konfiguration, die der Router (scripts/radiance) startet."
    }
   },
   "configs": {
    "baseline": {
     "label": "Standard (Radiance-eigene Spekulation)",
     "order": 0
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Concurrency (aggregierte t/s, pro Strom in Klammern). 27B-FP8: c1 103,6 / c4 348 (87) / c8 495 (62). Flash-Next RAM-Variante: c1 153 / c4 203 (51) / c8 354 (44). Flash-Next disk/wht6: c1 155 / c4 379 (95) / c8 582 (73). Flash-Next disk/exact: c1 155 / c4 391 (98) / c8 588 (74).",
    "Referenz aus frueheren Laeufen, hier nicht neu gemessen: llama.cpp Qwen3.8-27B Q8_0 ROCm Tensor-Split 29,7 t/s ohne MTP und 51,2 mit MTP n2 (Lauf 2026-09-30-qwen38-27b-q8-vs-q6); Flash-Next mit llama.cpp --fit rund 24 t/s und mit Strata IQ3_S rund 46 t/s (Werte aus frueheren Messungen, nicht in diesem Lauf).",
    "Start von Flash-Next: Mit n-gram im gepinnten RAM dauerte der Start rund 20 min, davon 977,6 s fuer das Pinnen der 47,7 GiB (Kernel-Treiber, svm_range_set_attr). Platte (3,2 GB/s direkt gemessen) und RAM-Kopie sind es nicht. Mit --ngram-placement disk ist der Server nach 40 s oben und nicht langsamer.",
    "Warum disk nicht langsamer ist, ist nicht gemessen. Vermutet werden die Heat-Engine (die RAM-Variante wurde direkt nach dem Start gemessen, die disk-Laeufe danach) und der Lesepfad: bei disk liest die CPU die wenigen Zeilen pro Token aus dem Page-Cache, bei gepinnt die GPU ueber PCIe. Ein sauberer Vergleich mit gleichem Aufwaermen steht aus.",
    "Streuung bei Flash-Next ist hoch: die ersten Wiederholungen nach dem Start sind langsamer (z. B. prosa 67 gegen 149 t/s). Der Median hat daher eine breite Unsicherheit, je Konfiguration nur ein Lauf.",
    "--tp-wire exact gegen wht6: kein messbarer Tempounterschied (Median 170,5 gegen 167,0 t/s). Der Guide nennt wht6 oberhalb von 128 KiB je Nachricht verlustbehaftet; exact ist deshalb vorzuziehen.",
    "Qualitaet nur grob geprueft: 8 Prompts mit greedy-Ausgabe gegen Strata IQ3_S (nicht gegen Q4_K_XL). Antworten sind inhaltlich gleichwertig, der Wortlaut weicht ab. Beide Backends rechnen 17*23+144/12 falsch (Radiance 407, Strata 409, richtig 403). Das sagt nichts ueber feine Qualitaetsunterschiede.",
    "Kontext: die Laeufe oben waren mit --max-model-len 200000 gestartet (Kontext nie gefuellt). Danach mit 262144 (volle Modellgrenze, disk/exact) gestartet: Start weiter 40 s, KV-Pool traegt 4,0 Sitzungen in voller Laenge statt 5,4. Ein Request mit 243580 Prompt-Token (Zufallswoerter, Passwort als Nadel bei einem Drittel) wurde angenommen und richtig beantwortet (BLAUER-OTTER-4711): Prefill rund 5800-6700 t/s (TTFT 36-42 s), Decode 108-122 t/s, aber nur ueber 12 bis 40 Token gemessen, also grob. Eine Anfrage ueber 262144 Token wird mit 400 abgelehnt (417828 Token getestet).",
    "KV-Cache-Typ: Radiance kennt nur bf16 und fp8, kein q8_0. Mit --kv-cache-dtype bf16 bei 262144 startet der Server ebenfalls in 40 s, der KV-Pool traegt aber nur 2,1 statt 4,0 Sitzungen in voller Laenge (560380 Token je Karte-Cache). Gleiche Nadelprobe mit 243580 Token: richtig beantwortet, Prefill 6159 t/s, Decode 107,6 t/s; kurze Prompts Median 157,1 t/s (nicht in den Konfigurationen abgelegt, ein Lauf). Kein messbarer Tempounterschied zu fp8.",
    "Nicht gemessen: lange Kontexte, MTP/Drafter einzeln an und aus, VRAM-Belegung von Flash-Next je Karte, kalter Page-Cache bei disk.",
    "Grenzen: je Konfiguration ein Lauf, kurze Prompts, nur Qwen-Modelle im .rad-Format, Radiance nur fuer RDNA4. tokenizer_perf_test und ops_doc der Radiance-Tests schlagen fehl (vermutlich unkritisch).",
    "Router-Einbau (llm-router, RADIANCE_MODELS): Das Modell qwen3.8-flash-next steht in der normalen Modellauswahl. Gemessen im Betrieb: Anfrage an das Radiance-Modell bei laufendem llama-Server bis zur Antwort 32 bis 33 s (llama-Server stoppen, Radiance mit disk-n-gram starten), Rueckweg auf ein llama-Modell (qwen3.8-27b-heretic, Vulkan) 23 s. Je ein Lauf, kurze Anfrage.",
    "Belege im Ordner: <backend>/baseline.server.log (Startlog mit Startbericht), _beilagen/ (bench_radiance.py, bench_conc.py, longctx.py, qual_run.py, qual_prompts.json) und die Antworttexte der Qualitaetsprobe als qualitaet-radiance-wht6.json, qualitaet-radiance-exact.json und qualitaet-strata-iq3s.json (8 Prompts, greedy, ohne Thinking). Die Concurrency-Rohwerte stehen je Backend in conc.jsonl.",
    "27B-FP8 bei vollem Kontext (radiance27_262k, fp8-KV): Start 15 s, der KV-Pool traegt 3,5 Sitzungen in voller Laenge. Median 107,3 t/s bei einem Strom, Concurrency (gesamt, pro Strom): c1 105,5 / c4 292,9 (73,2) / c8 548,1 (68,5) t/s, also kein Verlust gegen den 65536er Lauf. Nadelprobe mit 243580 Token richtig beantwortet, aber deutlich langsamer als Flash-Next: Prefill 2297 t/s (TTFT 106 s), Decode 57,3 t/s (nur ueber 12 Token gemessen).",
    "27B ueber den Router: Wechsel vom llama-Server auf das Radiance-Modell qwen3.8-27b-radiance bis zur Antwort 15 s, Wechsel zwischen den beiden Radiance-Modellen 15 s (27B) bzw. 33 s (Flash-Next), Rueckweg auf ein llama-Modell 15 s. Je ein Lauf. Der 27B steht neben dem llama-Modell qwen3.8-27b-code, ersetzt es nicht.",
    "Vergleichbarkeit 27B: Radiance laeuft in FP8 (fp8_e4m3), die llama-Referenz in Q8_0. Das sind verschiedene 8-Bit-Formate, die Qualitaet ist nicht verglichen. Die Qualitaetsprobe (qualitaet-radiance27-fp8.json, 8 Prompts, greedy) zeigt denselben Rechenfehler wie Flash-Next: 17*23+144/12 ergibt 431 statt 403. Bildeingabe: im ersten Build ohne FFmpeg wurden Bilder abgelehnt (capabilities image: false); nach dem Rebuild mit FFmpeg erkennt der 27B ein Bild (Fuchs vor Holzhuette, Antwort nach 13,9 s inklusive Start).",
    "Hinweis zu _beilagen/longctx.py: die abgelegte Fassung ist auf den 27B (Modell qwen3.8-27b-radiance, Port 8952 aus dem manuellen Lauf) eingestellt. Fuer Flash-Next Port 8951 und Modellname qwen4exp (oder qwen3.8-flash-next) eintragen.",
    "Bildmodell Qwen-Image 2.1 (Noct Q v4 Uncensored, FP8, 16,08 GiB, --tp 2, exact) ueber Radiance gegen ComfyUI (Qwen-Workflow BF16: uncensored GGUF plus LoRA, Heretic-Textencoder), je ein Lauf, gleiche Prompts, Seeds nur gleich innerhalb eines Backends. Radiance (25 Schritte, true_cfg_scale 3 mit negativem Prompt, also mit Guidance): Text-zu-Bild 1024x1024 16,2 s (kalt wie warm), 1344x768 16,1 s; Edit 1024x1024 mit einem Referenzbild 19,8 s; ein Edit ohne size laeuft in 2048x2048 und braucht 96 s. Start 9 bis 12 s, VRAM 30,9 und 32,5 GiB belegt (die Engine reserviert die Karte). ComfyUI (40 Schritte, cfg 1, ohne Guidance, LoRA an): 1024x1024 warm 49,1 s, mit Modellladen 62,1 s, bei 25 Schritten 31,1 s, 1344x768 47,1 s, Edit mit 25 Schritten 80,1 s (ein Lauf, auch Laden der Edit-Gewichte moeglich). Die Zahlen sind nicht gleich gerechnet (Schritte, Guidance, anderes Modell), grob ist Radiance 3 bis 4 Mal schneller.",
    "Bildqualitaet nur nach Augenschein bei zwei Text-zu-Bild-Prompts und einem Edit (Fuchs im Schnee, Leuchtturm, roter Schal): beide Backends liefern saubere Bilder ohne Artefakte, der Schal-Edit laesst bei beiden den Rest des Bildes unveraendert. Der Stil unterscheidet sich (Radiance: Fuchs gross und mittig, ComfyUI: kleiner im Bild und fotografischer); das sind verschiedene Modelle und verschiedene Guidance. Kein Qualitaetsurteil. Beispielbilder als JPEG in _beilagen/bilder (radiance_* und comfyui_*), Skripte gen.py und comfy_run.py in _beilagen.",
    "Radiance-Build mit FFmpeg: Bildmodelle brauchen den Media-Decoder auch zum Kodieren des PNG (ohne ihn antwortet jede Bildanfrage mit 500 'this build has no media decoder (RAD_WITH_FFMPEG)'). Nach apt install libavformat-dev libavcodec-dev libavutil-dev libswscale-dev libswresample-dev und cmake -DRAD_WITH_FFMPEG=ON ist das behoben. Schnelltests danach 70/74: neu rot mm_test (nur der Roundtrip eines verlustfreien WebP, Fehler -12; PNG und JPEG sind in Ordnung) und gbnf_test_shard1 (einzeln gruen, unter Last rot), wie vorher rot: tokenizer_perf_test, ops_doc."
   ],
   "results": {
    "radiance27": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 104.98,
        "median": 105.23,
        "max": 105.6,
        "mean": 105.26,
        "spread_pct": 0.6,
        "values": [
         105.0,
         105.45,
         104.98,
         105.6
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 2140.1,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 106.86,
        "median": 107.41,
        "max": 108.13,
        "mean": 107.45,
        "spread_pct": 1.2,
        "values": [
         107.43,
         108.13,
         106.86,
         107.38
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 2151.3,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 126.98,
        "median": 128.26,
        "max": 129.05,
        "mean": 128.13,
        "spread_pct": 1.6,
        "values": [
         128.22,
         128.3,
         126.98,
         129.05
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 2659.6,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 104.98,
       "median": 107.41,
       "max": 129.05,
       "mean": 113.61,
       "spread_pct": 22.4,
       "values": [
        105.0,
        105.45,
        104.98,
        105.6,
        107.43,
        108.13,
        106.86,
        107.38,
        128.22,
        128.3,
        126.98,
        129.05
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    },
    "radiance27_262k": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 105.04,
        "median": 107.28,
        "max": 109.05,
        "mean": 107.16,
        "spread_pct": 3.7,
        "values": [
         107.08,
         107.49,
         105.04,
         109.05
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1896.8,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 96.51,
        "median": 98.35,
        "max": 101.12,
        "mean": 98.58,
        "spread_pct": 4.7,
        "values": [
         99.56,
         97.13,
         101.12,
         96.51
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 2058.3,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 150.33,
        "median": 151.53,
        "max": 153.83,
        "mean": 151.8,
        "spread_pct": 2.3,
        "values": [
         151.66,
         150.33,
         153.83,
         151.39
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 2500.9,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 96.51,
       "median": 107.28,
       "max": 153.83,
       "mean": 119.18,
       "spread_pct": 53.4,
       "values": [
        107.08,
        107.49,
        105.04,
        109.05,
        99.56,
        97.13,
        101.12,
        96.51,
        151.66,
        150.33,
        153.83,
        151.39
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    },
    "radiance_flashnext": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 140.82,
        "median": 156.72,
        "max": 168.29,
        "mean": 155.63,
        "spread_pct": 17.5,
        "values": [
         149.19,
         140.82,
         168.29,
         164.24
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1343.0,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 66.62,
        "median": 134.52,
        "max": 149.18,
        "mean": 121.21,
        "spread_pct": 61.4,
        "values": [
         66.62,
         132.12,
         136.93,
         149.18
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1221.6,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 91.8,
        "median": 189.3,
        "max": 212.28,
        "mean": 170.67,
        "spread_pct": 63.6,
        "values": [
         91.8,
         186.74,
         191.85,
         212.28
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1769.6,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 66.62,
       "median": 149.19,
       "max": 212.28,
       "mean": 149.17,
       "spread_pct": 97.6,
       "values": [
        149.19,
        140.82,
        168.29,
        164.24,
        66.62,
        132.12,
        136.93,
        149.18,
        91.8,
        186.74,
        191.85,
        212.28
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    },
    "radiance_flashnext_disk": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 158.93,
        "median": 166.96,
        "max": 170.36,
        "mean": 165.8,
        "spread_pct": 6.8,
        "values": [
         158.93,
         164.41,
         169.51,
         170.36
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1499.7,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 139.08,
        "median": 145.24,
        "max": 154.81,
        "mean": 146.09,
        "spread_pct": 10.8,
        "values": [
         140.2,
         139.08,
         150.28,
         154.81
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1492.2,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 198.4,
        "median": 207.61,
        "max": 212.44,
        "mean": 206.52,
        "spread_pct": 6.8,
        "values": [
         198.4,
         204.71,
         210.51,
         212.44
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1939.1,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 139.08,
       "median": 166.96,
       "max": 212.44,
       "mean": 172.8,
       "spread_pct": 43.9,
       "values": [
        158.93,
        164.41,
        169.51,
        170.36,
        140.2,
        139.08,
        150.28,
        154.81,
        198.4,
        204.71,
        210.51,
        212.44
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    },
    "radiance_flashnext_disk_exact": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 158.02,
        "median": 160.03,
        "max": 161.98,
        "mean": 160.02,
        "spread_pct": 2.5,
        "values": [
         158.02,
         158.09,
         161.97,
         161.98
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1485.2,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 163.65,
        "median": 170.51,
        "max": 178.41,
        "mean": 170.77,
        "spread_pct": 8.7,
        "values": [
         163.65,
         168.47,
         172.54,
         178.41
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1502.5,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 195.07,
        "median": 200.31,
        "max": 207.63,
        "mean": 200.83,
        "spread_pct": 6.3,
        "values": [
         195.07,
         200.34,
         200.29,
         207.63
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1904.2,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 158.02,
       "median": 170.51,
       "max": 207.63,
       "mean": 177.2,
       "spread_pct": 29.1,
       "values": [
        158.02,
        158.09,
        161.97,
        161.98,
        163.65,
        168.47,
        172.54,
        178.41,
        195.07,
        200.34,
        200.29,
        207.63
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    }
   }
  },
  {
   "id": "2026-09-30-gemma4-heretic-split",
   "title": "Gemma-4-31B Heretic: Split-Mode, ROCm gegen Vulkan, MTP, Q6_K und Q8_0",
   "date": "2026-09-30",
   "timestamp": "2026-09-30T16:24+02:00",
   "question": "Ist ROCm mit Tensor-Split auch bei Gemma-4-31B Heretic schneller als das bisherige Vulkan-Preset, bringt MTP etwas, und was kostet Q8_0 gegenueber Q6_K?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "7.2.4"
   },
   "model": {
    "Q6_K": "gemma-4-31B-it-uncensored-heretic-Q6_K.gguf (25,2 GB)",
    "Q8_0": "gemma-4-31B-it-uncensored-heretic-Q8_0.gguf (32,6 GB), SHA256 geprueft",
    "mmproj": "gemma-4-31B-it-mmproj-BF16.gguf, in allen Laeufen geladen",
    "Draft": "mtp-gemma-4-31B-it.gguf (Assistant der HauhauCS-Variante), das Heretic-Modell hat keinen eingebetteten Head",
    "Build": "b11177 (0.5.0-dev), Mainline ROCm und Vulkan"
   },
   "method": {
    "Kontext": "131072 auf zwei Karten, ausser Vulkan Einzelkarte mit 65536 (bisheriges Preset)",
    "Slots": "1, cache-type-k/v q8_0, flash-attn on",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf, ein Lauf je Konfiguration",
    "Kennzahl": "Median der Einzelwerte",
    "Prefill": "nicht aussagekraeftig, die Prompts hatten nur 55 Token"
   },
   "cmdline": "llama-server -m <Q6_K|Q8_0>.gguf --mmproj gemma-4-31B-it-mmproj-BF16.gguf --device ROCm0,ROCm1 --split-mode tensor --ctx-size 131072 --flash-attn on --cache-type-k q8_0 --cache-type-v q8_0 --parallel 1 [--model-draft mtp-gemma-4-31B-it.gguf --spec-type draft-mtp --spec-draft-n-max 2]",
   "backends": {
    "q6-vulkan-single": {
     "label": "Q6_K, Vulkan, 1 Karte",
     "device": "Vulkan0",
     "detail": "Bisheriges Preset, ctx 65536."
    },
    "q6-vulkan-layer": {
     "label": "Q6_K, Vulkan, Layer-Split",
     "device": "Vulkan0,Vulkan1",
     "detail": "--split-mode layer, ctx 131072."
    },
    "q6-rocm-layer": {
     "label": "Q6_K, ROCm, Layer-Split",
     "device": "ROCm0,ROCm1",
     "detail": "--split-mode layer, ctx 131072."
    },
    "q6-rocm-tensor": {
     "label": "Q6_K, ROCm, Tensor-Split",
     "device": "ROCm0,ROCm1",
     "detail": "--split-mode tensor, ctx 131072. Enthaelt auch mtp2."
    },
    "q8-rocm-tensor": {
     "label": "Q8_0, ROCm, Tensor-Split",
     "device": "ROCm0,ROCm1",
     "detail": "--split-mode tensor, ctx 131072, nur mtp2 gemessen."
    }
   },
   "configs": {
    "baseline": {
     "label": "ohne MTP",
     "order": 0
    },
    "mtp2": {
     "label": "MTP n-max 2 (Assistant-Draft)",
     "order": 1
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Median in t/s, Q6_K ohne MTP: Vulkan 1 Karte 21,95; Vulkan Layer 19,23; ROCm Layer 20,05; ROCm Tensor 30,76. ROCm mit Tensor-Split ist rund 40 Prozent schneller als das bisherige Preset und 53 Prozent schneller als ROCm Layer.",
    "Layer-Split bremst bei Gemma wie bei Qwen gegenueber der Einzelkarte, auf ROCm (20,05) etwas weniger als auf Vulkan (19,23).",
    "MTP mit dem Assistant-Draft der HauhauCS-Variante funktioniert auch beim Heretic-Modell: Q6_K ROCm Tensor 48,49 gegen 30,76 t/s ohne MTP (plus 58 Prozent), Akzeptanz 0,639. Bei HauhauCS selbst lag sie laut Katalog bei 0,69 bis 0,80.",
    "Q8_0 mit MTP (ROCm, Tensor, ctx 131072): 42,91 t/s, Akzeptanz 0,617, also rund 11 Prozent unter Q6_K mit MTP (48,49). Je Prompt Q8_0: code 42,9, prosa 35,6, reasoning 45,0; Q6_K: code 48,8, prosa 41,8, reasoning 50,2.",
    "VRAM beider Karten in GiB: Q6_K ohne MTP 18,16 + 17,48; Q6_K mit Draft 19,60 + 18,93; Q8_0 mit Draft 23,24 + 22,57 (zusammen 45,8 von 63,7). Vulkan Einzelkarte 28,95 bei ctx 65536.",
    "Q8_0 laeuft damit nicht neben dem Coder (Q8_0, 40,3 GiB) und auch nicht neben dem Agenten (rund 22 GiB, zusammen rund 68 GiB). Das Modell kann nur allein laden.",
    "Nicht gemessen: Q8_0 ohne MTP, Q8_0 auf Vulkan (Layer-Split ueber beide Karten) und Q8_0 mit Layer-Split auf ROCm. Die Frage, ob ROCm bei Q8_0 schneller ist als Vulkan, ist damit nur ueber die Q6_K-Werte belegt.",
    "Nicht gemessen ist auch die Qualitaet. Laut Katalog ist Gemma 4 QAT-trainiert fuer 4-Bit, und die Modellkarte der HauhauCS-Variante sieht bei hoeheren Quants keinen Qualitaetsgewinn. Ob das fuer die Heretic-Variante gilt, ist offen.",
    "Grenzen: ein Lauf je Konfiguration, kurze Prompts, Kontext nicht gefuellt, ein Slot. Tensor-Split ist in llama.cpp als EXPERIMENTAL gekennzeichnet."
   ],
   "results": {
    "q6-rocm-layer": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 19.18,
        "median": 20.06,
        "max": 20.64,
        "mean": 19.99,
        "spread_pct": 7.3,
        "values": [
         19.18,
         20.64,
         19.96,
         20.16
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 228.0,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 19.32,
        "median": 19.99,
        "max": 20.3,
        "mean": 19.9,
        "spread_pct": 4.9,
        "values": [
         19.32,
         20.3,
         19.84,
         20.14
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 258.9,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 18.89,
        "median": 19.93,
        "max": 20.7,
        "mean": 19.86,
        "spread_pct": 9.1,
        "values": [
         18.89,
         19.63,
         20.7,
         20.22
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 246.2,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 18.89,
       "median": 20.05,
       "max": 20.7,
       "mean": 19.91,
       "spread_pct": 9.0,
       "values": [
        19.18,
        20.64,
        19.96,
        20.16,
        19.32,
        20.3,
        19.84,
        20.14,
        18.89,
        19.63,
        20.7,
        20.22
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    },
    "q6-rocm-tensor": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 29.95,
        "median": 30.76,
        "max": 31.09,
        "mean": 30.64,
        "spread_pct": 3.7,
        "values": [
         29.95,
         30.51,
         31.01,
         31.09
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 246.4,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 30.3,
        "median": 30.76,
        "max": 31.15,
        "mean": 30.74,
        "spread_pct": 2.8,
        "values": [
         30.68,
         30.3,
         31.15,
         30.84
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 284.1,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 30.42,
        "median": 30.7,
        "max": 31.01,
        "mean": 30.7,
        "spread_pct": 1.9,
        "values": [
         30.42,
         30.44,
         31.01,
         30.95
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 284.9,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 29.95,
       "median": 30.76,
       "max": 31.15,
       "mean": 30.7,
       "spread_pct": 3.9,
       "values": [
        29.95,
        30.51,
        31.01,
        31.09,
        30.68,
        30.3,
        31.15,
        30.84,
        30.42,
        30.44,
        31.01,
        30.95
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 46.93,
        "median": 48.81,
        "max": 50.09,
        "mean": 48.66,
        "spread_pct": 6.5,
        "values": [
         46.93,
         47.73,
         49.89,
         50.09
        ],
        "acceptance": 69.5,
        "mean_len": 2.37,
        "pred_n": 256,
        "prompt_tps": 207.0,
        "speedup": 1.587
       },
       "prosa": {
        "n": 4,
        "min": 40.61,
        "median": 41.76,
        "max": 42.2,
        "mean": 41.58,
        "spread_pct": 3.8,
        "values": [
         41.71,
         40.61,
         41.81,
         42.2
        ],
        "acceptance": 50.6,
        "mean_len": 2.0,
        "pred_n": 256,
        "prompt_tps": 258.0,
        "speedup": 1.358
       },
       "reasoning": {
        "n": 4,
        "min": 49.24,
        "median": 50.2,
        "max": 50.62,
        "mean": 50.06,
        "spread_pct": 2.8,
        "values": [
         50.62,
         49.24,
         49.96,
         50.43
        ],
        "acceptance": 74.5,
        "mean_len": 2.46,
        "pred_n": 256,
        "prompt_tps": 244.2,
        "speedup": 1.635
       }
      },
      "overall": {
       "n": 12,
       "min": 40.61,
       "median": 48.49,
       "max": 50.62,
       "mean": 46.77,
       "spread_pct": 20.6,
       "values": [
        46.93,
        47.73,
        49.89,
        50.09,
        41.71,
        40.61,
        41.81,
        42.2,
        50.62,
        49.24,
        49.96,
        50.43
       ],
       "acceptance": 63.9,
       "mean_len": 2.26
      },
      "speedup": 1.576
     }
    },
    "q6-vulkan-layer": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 18.92,
        "median": 19.05,
        "max": 19.19,
        "mean": 19.05,
        "spread_pct": 1.5,
        "values": [
         19.07,
         18.92,
         19.19,
         19.03
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 200.0,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 19.1,
        "median": 19.33,
        "max": 19.61,
        "mean": 19.34,
        "spread_pct": 2.6,
        "values": [
         19.26,
         19.61,
         19.1,
         19.39
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 195.1,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 19.14,
        "median": 19.33,
        "max": 19.44,
        "mean": 19.31,
        "spread_pct": 1.6,
        "values": [
         19.39,
         19.44,
         19.14,
         19.28
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 271.8,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 18.92,
       "median": 19.23,
       "max": 19.61,
       "mean": 19.23,
       "spread_pct": 3.6,
       "values": [
        19.07,
        18.92,
        19.19,
        19.03,
        19.26,
        19.61,
        19.1,
        19.39,
        19.39,
        19.44,
        19.14,
        19.28
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    },
    "q6-vulkan-single": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 21.97,
        "median": 21.99,
        "max": 21.99,
        "mean": 21.98,
        "spread_pct": 0.1,
        "values": [
         21.97,
         21.99,
         21.99,
         21.98
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 287.9,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 21.92,
        "median": 21.95,
        "max": 21.95,
        "mean": 21.94,
        "spread_pct": 0.2,
        "values": [
         21.95,
         21.92,
         21.95,
         21.95
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 273.4,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 21.82,
        "median": 21.91,
        "max": 21.92,
        "mean": 21.89,
        "spread_pct": 0.4,
        "values": [
         21.82,
         21.9,
         21.92,
         21.92
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 376.9,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 21.82,
       "median": 21.95,
       "max": 21.99,
       "mean": 21.94,
       "spread_pct": 0.8,
       "values": [
        21.97,
        21.99,
        21.99,
        21.98,
        21.95,
        21.92,
        21.95,
        21.95,
        21.82,
        21.9,
        21.92,
        21.92
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     }
    },
    "q8-rocm-tensor": {
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 39.78,
        "median": 42.91,
        "max": 43.68,
        "mean": 42.32,
        "spread_pct": 9.1,
        "values": [
         39.78,
         42.72,
         43.1,
         43.68
        ],
        "acceptance": 67.3,
        "mean_len": 2.33,
        "pred_n": 256,
        "prompt_tps": 261.8,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 33.86,
        "median": 35.59,
        "max": 36.14,
        "mean": 35.3,
        "spread_pct": 6.4,
        "values": [
         33.86,
         35.68,
         35.51,
         36.14
        ],
        "acceptance": 47.1,
        "mean_len": 1.92,
        "pred_n": 256,
        "prompt_tps": 297.8,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 43.52,
        "median": 44.96,
        "max": 45.35,
        "mean": 44.7,
        "spread_pct": 4.1,
        "values": [
         43.52,
         44.82,
         45.35,
         45.1
        ],
        "acceptance": 74.5,
        "mean_len": 2.46,
        "pred_n": 256,
        "prompt_tps": 291.8,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 33.86,
       "median": 42.91,
       "max": 45.35,
       "mean": 40.77,
       "spread_pct": 26.8,
       "values": [
        39.78,
        42.72,
        43.1,
        43.68,
        33.86,
        35.68,
        35.51,
        36.14,
        43.52,
        44.82,
        45.35,
        45.1
       ],
       "acceptance": 61.7,
       "mean_len": 2.21
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-09-30-parallelbetrieb-q8-q4-prefill",
   "title": "Parallelbetrieb Coder Q8_0 und Agent Q4_K_M, Prompt-Processing",
   "date": "2026-09-30",
   "timestamp": "2026-09-30T15:55+02:00",
   "question": "Wie verhalten sich Prompt-Processing und Generierung, wenn der Coder (Q8_0, ca. 3k-Prompt) und der Agent (Q4_K_M, ca. 12k-Prompt) einzeln und gleichzeitig laufen?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "7.2.4"
   },
   "model": {
    "Coder": "Qwen3.8-27B-Q8_0, ROCm0,ROCm1, Tensor-Split, MTP n-max 2, ctx 262144",
    "Agent": "Ornstein-Hermes-3.6-27b-SABER-Q4_K_M (16,5 GB), ROCm0,ROCm1, Layer-Split, kein MTP, ctx 81920",
    "Build": "b11177 (0.5.0-dev), Mainline ROCm, server-multi mit --models-max 2"
   },
   "method": {
    "Prompts": "Coder 3010 Token (Python-Code mit Bitte um Review), Agent 12071 Token (WEG-Text mit Bitte um Zusammenfassung)",
    "Einzeln": "Anfragen nacheinander, das andere Modell geladen, aber untaetig",
    "Gleichzeitig": "beide Anfragen im selben Moment gestartet",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false, Thinking aus",
    "Messung": "je Bedingung 2 Wiederholungen, 256 Tokens, ein kurzer Warmlauf je Modell",
    "Kennzahl": "Einzelwerte, bei n=2 kein Median",
    "Weg": "HTTP ueber den Router auf Port 8898"
   },
   "cmdline": "llama-launcher start server-multi (--models-max 2 --cache-ram 32768); Skript pp-bench.py, REPS=2",
   "backends": {
    "einzeln": {
     "label": "einzeln (anderes Modell idle)",
     "device": "ROCm0,ROCm1",
     "detail": "Beide Modelle geladen, die Anfragen laufen nacheinander."
    },
    "gleichzeitig": {
     "label": "gleichzeitig",
     "device": "ROCm0,ROCm1",
     "detail": "Beide Anfragen im selben Moment, die Phasen ueberlappen sich je nach Laenge der Prompts."
    }
   },
   "configs": {
    "coder": {
     "label": "Coder (Q8_0, 3k-Prompt, MTP)",
     "order": 0
    },
    "agent": {
     "label": "Agent (Q4_K_M, 12k-Prompt, ohne MTP)",
     "order": 1
    }
   },
   "prompts": {
    "lang": "Coder: 3010 Token Python-Code, Agent: 12071 Token Fliesstext, je mit Aufgabe am Ende"
   },
   "notes": [
    "Prompt-Processing in t/s (Rep 1 / Rep 2): Coder einzeln 1026 / 1080, gleichzeitig 423 / 555; Agent einzeln 1860 / 1824, gleichzeitig 1469 / 1503. Der Coder verliert beim Prefill 49 bis 59 Prozent, der Agent 18 bis 21 Prozent.",
    "Generierung in t/s (Rep 1 / Rep 2): Coder einzeln 49,3 / 52,0, gleichzeitig 26,8 / 16,7; Agent einzeln 24,9 / 25,4, gleichzeitig 20,9 / 16,4.",
    "Die Streuung im gleichzeitigen Betrieb ist gross (Coder 26,8 gegen 16,7, Agent 20,9 gegen 16,4) und mit zwei Wiederholungen nicht belastbar. Im frueheren Lauf 2026-09-30-parallelbetrieb-coder-agent mit kurzen Prompts lagen die Werte gleichzeitig bei 30,6 (Coder) und 20,1 (Agent). Der Unterschied kommt vermutlich daher, dass hier der lange 12k-Prefill des Agenten (rund 7 bis 8 s) mit der Generierung des Coders ueberlappt. Prefill ist rechenintensiv und bremst das gleichzeitig laufende Decoding stark. Das ist eine Vermutung, nicht getrennt gemessen.",
    "Der Agent verarbeitet seinen Prompt einzeln rund 1,7-mal so schnell wie der Coder (1840 gegen 1050 t/s). Denkbare Gruende sind der kleinere Quant (Q4_K_M gegen Q8_0), der Layer-Split ohne Synchronisation je Schicht und der laengere Prompt mit besserer Auslastung. Nicht getrennt gemessen.",
    "Die Generierung ohne Konkurrenz entspricht den frueheren Laeufen: Coder rund 50 t/s mit Q8_0 (Q6_K: rund 52 bis 56), Agent rund 25 t/s (Q5_K_M: 23,9 bis 25,5).",
    "VRAM (GiB, beide Modelle geladen): card0 29,67, card1 30,64 nach dem Warmlauf, am Ende 29,66 und 30,79 von je 31,86. Frei bleiben rund 2,2 und 1,1 GiB. Mit ctx 81920 beim Agenten ist der Platz ausgereizt, die Schaetzung von rund 88k Kontext war zu optimistisch.",
    "Tool-Calling des Agenten mit Q4_K_M geprueft: zwei Anfragen mit get_weather lieferten saubere tool_calls mit korrekten Argumenten (auch unit fahrenheit). Nur eine Funktion, kein mehrstufiger Agentenlauf.",
    "Der Agent hat keinen MTP-Head: weder die Q5_K_M- noch die Q4_K_M-Datei enthaelt blk.64.nextn-Tensoren oder den Schluessel qwen35.nextn_predict_layers (der Coder schon).",
    "Grenzen: 2 Wiederholungen je Bedingung, ein Prompt je Modell, Kontext nicht gefuellt, ein Slot je Modell. Der Agent hat keine Verweigerungs-Leitplanken (SABER)."
   ],
   "results": {
    "einzeln": {
     "agent": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "lang": {
        "n": 2,
        "min": 24.88,
        "median": 25.15,
        "max": 25.42,
        "mean": 25.15,
        "spread_pct": 2.1,
        "values": [
         24.88,
         25.42
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1842.3,
        "speedup": null
       }
      },
      "overall": {
       "n": 2,
       "min": 24.88,
       "median": 25.15,
       "max": 25.42,
       "mean": 25.15,
       "spread_pct": 2.1,
       "values": [
        24.88,
        25.42
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": null
     },
     "coder": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "lang": {
        "n": 2,
        "min": 49.34,
        "median": 50.68,
        "max": 52.03,
        "mean": 50.68,
        "spread_pct": 5.3,
        "values": [
         49.34,
         52.03
        ],
        "acceptance": 75.0,
        "mean_len": 2.49,
        "pred_n": 256,
        "prompt_tps": 1053.4,
        "speedup": null
       }
      },
      "overall": {
       "n": 2,
       "min": 49.34,
       "median": 50.68,
       "max": 52.03,
       "mean": 50.68,
       "spread_pct": 5.3,
       "values": [
        49.34,
        52.03
       ],
       "acceptance": 75.0,
       "mean_len": 2.49
      },
      "speedup": null
     }
    },
    "gleichzeitig": {
     "agent": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "lang": {
        "n": 2,
        "min": 16.39,
        "median": 18.67,
        "max": 20.95,
        "mean": 18.67,
        "spread_pct": 24.4,
        "values": [
         20.95,
         16.39
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 1486.2,
        "speedup": null
       }
      },
      "overall": {
       "n": 2,
       "min": 16.39,
       "median": 18.67,
       "max": 20.95,
       "mean": 18.67,
       "spread_pct": 24.4,
       "values": [
        20.95,
        16.39
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": null
     },
     "coder": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "lang": {
        "n": 2,
        "min": 16.7,
        "median": 21.74,
        "max": 26.79,
        "mean": 21.74,
        "spread_pct": 46.4,
        "values": [
         26.79,
         16.7
        ],
        "acceptance": 75.0,
        "mean_len": 2.49,
        "pred_n": 256,
        "prompt_tps": 488.8,
        "speedup": null
       }
      },
      "overall": {
       "n": 2,
       "min": 16.7,
       "median": 21.74,
       "max": 26.79,
       "mean": 21.74,
       "spread_pct": 46.4,
       "values": [
        26.79,
        16.7
       ],
       "acceptance": 75.0,
       "mean_len": 2.49
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-09-30-parallelbetrieb-coder-agent",
   "title": "Parallelbetrieb Coding-Modell und Agenten-Modell, zwei R9700",
   "date": "2026-09-30",
   "timestamp": "2026-09-30T15:35+02:00",
   "question": "Wie stark bremsen sich qwen3.8-27b-code und ornstein-hermes-27b aus, wenn beide im selben Router geladen sind und gleichzeitig generieren, und kostet das reine Geladensein Tempo?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "7.2.4"
   },
   "model": {
    "Coder": "Qwen3.8-27B-UD-Q6_K, ROCm0,ROCm1, Tensor-Split, MTP n-max 2, ctx 262144",
    "Agent": "Ornstein-Hermes-3.6-27b-SABER-Q5_K_M (19,2 GB), ROCm0,ROCm1, Layer-Split, kein MTP, ctx 131072",
    "Build": "b11177 (0.5.0-dev), Mainline ROCm, server-multi mit --models-max 2"
   },
   "method": {
    "Aufbau": "beide Modelle im Router geladen, je 1 Slot",
    "Einzeln": "Anfragen nacheinander, das andere Modell geladen, aber untaetig",
    "Gleichzeitig": "beide Anfragen im selben Moment gestartet",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false, Thinking aus",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf, ein Lauf",
    "Kennzahl": "Median der Einzelwerte",
    "Weg": "HTTP ueber den Router auf Port 8898, /v1/chat/completions"
   },
   "cmdline": "llama-launcher start server-multi (--models-max 2 --cache-ram 32768), Modelle per Router geladen; Skript parallel-bench.py",
   "backends": {
    "einzeln": {
     "label": "einzeln (anderes Modell idle)",
     "device": "ROCm0,ROCm1",
     "detail": "Beide Modelle geladen, die Anfragen laufen nacheinander."
    },
    "gleichzeitig": {
     "label": "gleichzeitig",
     "device": "ROCm0,ROCm1",
     "detail": "Beide Modelle generieren im selben Moment."
    }
   },
   "configs": {
    "coder": {
     "label": "Coder (Q6_K, MTP)",
     "order": 0
    },
    "agent": {
     "label": "Agent (Q5_K_M, ohne MTP)",
     "order": 1
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Median in t/s (einzeln / gleichzeitig): Coder 56,6 / 30,6 (minus 46 Prozent), Agent 25,5 / 20,1 (minus 21 Prozent). Beide Modelle bremsen sich also gegenseitig, der Coder deutlich staerker.",
    "Geladensein allein kostet kein messbares Tempo: die Werte 'einzeln' wurden mit dem ruhenden anderen Modell im VRAM gemessen. Der Coder liegt dort mit 56,6 t/s (code 56,6, prosa 52,2, reasoning 60,1) auf oder ueber dem Niveau der Laeufe ohne Agenten (Q6_K, Tensor-Split, mtp2: 52,0). Das ist ein Vergleich gegen einen anderen Lauf vom selben Tag, kein Bestandteil dieser Reihe.",
    "Der Einbruch tritt nur auf, wenn beide gleichzeitig generieren. Bei einem Agenten, der zwischen Tool-Aufrufen wartet, ueberschneiden sich die Phasen oft nur teilweise.",
    "Der Agent ohne MTP und mit Layer-Split ist mit 25,5 t/s einzeln deutlich langsamer als der Coder. Das passt zur Baseline ohne MTP beim Q6_K auf ROCm (24,0 t/s im Lauf 2026-09-30-qwen38-27b-rocm-p2p).",
    "Die Draft-Akzeptanz des Coders liegt mit 0,719 in beiden Bedingungen gleich: MTP ist von der Konkurrenz nicht betroffen, nur das Tempo des Vorwaertslaufs.",
    "VRAM (GiB, beide Modelle geladen): card0 28,87, card1 29,71 von je 31,86. Frei bleiben 3,0 und 2,1 GiB, der Wert war nach der Messung unveraendert. Der Kontext des Agenten (131072) ist damit ausgereizt.",
    "Abweichung zu einer ersten Schnellmessung am selben Tag (Coder 52,4 einzeln, 29,7 gleichzeitig, Agent 23,9 und 19,6, nur Code-Prompt, ohne top_k und seed): die Werte dieser Reihe liegen leicht darueber. Die Ursache ist nicht untersucht, die Aussage (Coder halbiert, Agent verliert rund ein Fuenftel) bleibt gleich.",
    "Nicht gemessen: Tempo bei gefuelltem Kontext, mehr als ein Slot je Modell, andere Quants. Der Agent ist nur auf Tool-Calling mit einer Funktion getestet, kein mehrstufiger Agentenlauf, und hat keine Verweigerungs-Leitplanken (SABER).",
    "Grenzen: ein Lauf je Bedingung, kurze Prompts, Kontext nicht gefuellt."
   ],
   "results": {
    "einzeln": {
     "agent": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 24.23,
        "median": 24.99,
        "max": 26.57,
        "mean": 25.2,
        "spread_pct": 9.3,
        "values": [
         24.64,
         26.57,
         24.23,
         25.34
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 271.2,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 25.59,
        "median": 25.81,
        "max": 26.25,
        "mean": 25.87,
        "spread_pct": 2.6,
        "values": [
         26.25,
         25.89,
         25.59,
         25.73
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 275.4,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 24.12,
        "median": 24.28,
        "max": 26.5,
        "mean": 24.79,
        "spread_pct": 9.8,
        "values": [
         24.2,
         24.12,
         26.5,
         24.36
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 379.3,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 24.12,
       "median": 25.46,
       "max": 26.57,
       "mean": 25.29,
       "spread_pct": 9.6,
       "values": [
        24.64,
        26.57,
        24.23,
        25.34,
        26.25,
        25.89,
        25.59,
        25.73,
        24.2,
        24.12,
        26.5,
        24.36
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": null
     },
     "coder": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 54.5,
        "median": 56.58,
        "max": 61.33,
        "mean": 57.25,
        "spread_pct": 12.1,
        "values": [
         54.5,
         61.33,
         56.77,
         56.39
        ],
        "acceptance": 78.3,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 141.6,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 51.89,
        "median": 52.19,
        "max": 52.45,
        "mean": 52.18,
        "spread_pct": 1.1,
        "values": [
         52.3,
         52.45,
         51.89,
         52.07
        ],
        "acceptance": 59.5,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 159.1,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 57.5,
        "median": 60.14,
        "max": 62.45,
        "mean": 60.06,
        "spread_pct": 8.2,
        "values": [
         57.5,
         57.97,
         62.45,
         62.31
        ],
        "acceptance": 80.1,
        "mean_len": 2.59,
        "pred_n": 256,
        "prompt_tps": 221.5,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 51.89,
       "median": 56.58,
       "max": 62.45,
       "mean": 56.49,
       "spread_pct": 18.7,
       "values": [
        54.5,
        61.33,
        56.77,
        56.39,
        52.3,
        52.45,
        51.89,
        52.07,
        57.5,
        57.97,
        62.45,
        62.31
       ],
       "acceptance": 71.9,
       "mean_len": 2.42
      },
      "speedup": null
     }
    },
    "gleichzeitig": {
     "agent": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 20.01,
        "median": 20.16,
        "max": 20.94,
        "mean": 20.32,
        "spread_pct": 4.6,
        "values": [
         20.94,
         20.01,
         20.02,
         20.31
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 257.9,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 19.53,
        "median": 19.71,
        "max": 20.21,
        "mean": 19.79,
        "spread_pct": 3.4,
        "values": [
         20.21,
         19.53,
         19.73,
         19.68
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 247.1,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 19.8,
        "median": 20.4,
        "max": 21.0,
        "mean": 20.4,
        "spread_pct": 5.9,
        "values": [
         20.22,
         20.59,
         21.0,
         19.8
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 326.4,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 19.53,
       "median": 20.11,
       "max": 21.0,
       "mean": 20.17,
       "spread_pct": 7.3,
       "values": [
        20.94,
        20.01,
        20.02,
        20.31,
        20.21,
        19.53,
        19.73,
        19.68,
        20.22,
        20.59,
        21.0,
        19.8
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": null
     },
     "coder": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 30.07,
        "median": 30.63,
        "max": 31.11,
        "mean": 30.61,
        "spread_pct": 3.4,
        "values": [
         31.11,
         30.07,
         30.55,
         30.7
        ],
        "acceptance": 78.3,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 72.1,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 26.05,
        "median": 26.3,
        "max": 26.71,
        "mean": 26.34,
        "spread_pct": 2.5,
        "values": [
         26.71,
         26.05,
         26.23,
         26.38
        ],
        "acceptance": 59.5,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 70.2,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 30.67,
        "median": 31.05,
        "max": 31.73,
        "mean": 31.12,
        "spread_pct": 3.4,
        "values": [
         31.29,
         30.67,
         31.73,
         30.81
        ],
        "acceptance": 80.1,
        "mean_len": 2.59,
        "pred_n": 256,
        "prompt_tps": 108.6,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 26.05,
       "median": 30.61,
       "max": 31.73,
       "mean": 29.36,
       "spread_pct": 18.6,
       "values": [
        31.11,
        30.07,
        30.55,
        30.7,
        26.71,
        26.05,
        26.23,
        26.38,
        31.29,
        30.67,
        31.73,
        30.81
       ],
       "acceptance": 71.9,
       "mean_len": 2.42
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-09-30-qwen38-27b-q8-vs-q6",
   "title": "Quant Q8_0 gegen Q6_K bei vollem Kontext, ROCm Tensor-Split, Qwen3.8-27B",
   "date": "2026-09-30",
   "timestamp": "2026-09-30T13:40+02:00",
   "question": "Kostet die hoechste Quantisierung, die bei ctx 262144 in 2x31,9 GiB passt (Q8_0), Geschwindigkeit gegenueber Q6_K?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "7.2.4"
   },
   "model": {
    "Q8_0": "Qwen3.8-27B-Q8_0.gguf (27,1 GiB)",
    "Q6_K": "Qwen3.8-27B-UD-Q6_K.gguf (20,5 GiB)",
    "Draft-Head": "eingebettet (blk.64), kein -md, in beiden Dateien vorhanden",
    "Build": "b11177 (0.5.0-dev), Mainline ROCm"
   },
   "method": {
    "Kontext": "262144 (nicht gefuellt), cache-type-k/v q8_0, flash-attn on, 1 Slot",
    "Split": "--split-mode tensor ueber ROCm0,ROCm1",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf, je Konfiguration ein Lauf",
    "Kennzahl": "Median der Einzelwerte",
    "Spekulation": "draft-mtp, spec-draft-n-max 2"
   },
   "cmdline": "llama-server -m <Q8_0|UD-Q6_K>.gguf --device ROCm0,ROCm1 --split-mode tensor --ctx-size 262144 --flash-attn on --cache-type-k q8_0 --cache-type-v q8_0 --parallel 1 [--spec-type draft-mtp --spec-draft-n-max 2]",
   "backends": {
    "q6": {
     "label": "Q6_K (UD)",
     "device": "ROCm0,ROCm1",
     "detail": "Qwen3.8-27B-UD-Q6_K.gguf, Kontrolle mit dem aktuellen Preset-Quant."
    },
    "q8": {
     "label": "Q8_0",
     "device": "ROCm0,ROCm1",
     "detail": "Qwen3.8-27B-Q8_0.gguf."
    }
   },
   "configs": {
    "baseline": {
     "label": "ohne MTP",
     "order": 0
    },
    "mtp2": {
     "label": "MTP n-max 2",
     "order": 1
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Median in t/s (mtp2 / ohne MTP): Q6_K 52,0 / 34,5; Q8_0 51,2 / 29,7. Mit MTP liegt Q8_0 nur rund 1,5 Prozent unter Q6_K, ohne MTP rund 14 Prozent.",
    "Der Abstand mit MTP liegt im Bereich der Streuung zwischen Laeufen: Q6_K mit Tensor-Split kam im Lauf 2026-09-30-qwen38-27b-rocm-p2p auf 52,75 t/s, heute auf 51,99. Bei einem Lauf je Konfiguration ist der Unterschied mit MTP nicht belastbar.",
    "Je Prompt (mtp2, Median): code Q6 50,4 gegen Q8 52,0; prosa 51,3 gegen 46,8; reasoning 57,2 gegen 53,7. Es gibt keinen einheitlichen Sieger, Prosa fiel bei Q8_0 am staerksten ab.",
    "MTP gleicht den Bandbreitennachteil von Q8_0 weitgehend aus: Speedup durch MTP 1,51x bei Q6_K, 1,73x bei Q8_0. Die Draft-Akzeptanz ist bei Q8_0 hoeher (0,693 gegen 0,648), plausibel weil Q8_0 naeher am Original liegt und die Drafts des eingebetteten Heads besser passen. Das ist eine Vermutung, nicht untersucht.",
    "Der MTP-Head steckt in Qwen3.8-27B-Q8_0.gguf: das Serverlog meldet 'creating MTP draft context against the target model', die Akzeptanz liegt bei 0,69.",
    "Die vorab genannte Schaetzung von 20 bis 25 Prozent Tempoverlust fuer Q8_0 war zu hoch. Sie haette nur ohne MTP annaehernd gestimmt (minus 14 Prozent).",
    "VRAM in GiB (beide Karten, mtp2): Q6_K 16,84 + 16,95 = 33,8; Q8_0 20,00 + 20,10 = 40,1. Bei 256k Kontext bleiben mit Q8_0 rund 23 GiB frei.",
    "Prefill (Median t/s, kurze Prompts mit rund 90 Token, deshalb nur grob): mtp2 Q6_K 237, Q8_0 270; ohne MTP 260 gegen 287. Q8_0 war hier nicht langsamer.",
    "Nicht gemessen: Qualitaet der Antworten. Die Reihe sagt nur etwas zur Geschwindigkeit. Ob Q8_0 bei Coding- oder Tool-Aufgaben messbar bessere Ergebnisse liefert, ist offen.",
    "Grenzen: je Konfiguration nur ein Lauf, kurze Prompts, Kontext nicht gefuellt, ein Slot. Tensor-Split ist in llama.cpp als EXPERIMENTAL gekennzeichnet."
   ],
   "results": {
    "q6": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 33.42,
        "median": 34.58,
        "max": 35.0,
        "mean": 34.4,
        "spread_pct": 4.6,
        "values": [
         33.42,
         34.25,
         35.0,
         34.92
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 230.8,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 33.93,
        "median": 34.42,
        "max": 34.82,
        "mean": 34.4,
        "spread_pct": 2.6,
        "values": [
         33.93,
         34.05,
         34.79,
         34.82
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 254.4,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 33.77,
        "median": 34.47,
        "max": 34.86,
        "mean": 34.39,
        "spread_pct": 3.2,
        "values": [
         33.77,
         34.09,
         34.84,
         34.86
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 263.3,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 33.42,
       "median": 34.52,
       "max": 35.0,
       "mean": 34.4,
       "spread_pct": 4.6,
       "values": [
        33.42,
        34.25,
        35.0,
        34.92,
        33.93,
        34.05,
        34.79,
        34.82,
        33.77,
        34.09,
        34.84,
        34.86
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 47.88,
        "median": 50.45,
        "max": 52.07,
        "mean": 50.21,
        "spread_pct": 8.3,
        "values": [
         47.88,
         49.14,
         52.07,
         51.75
        ],
        "acceptance": 58.6,
        "mean_len": 2.15,
        "pred_n": 256,
        "prompt_tps": 220.1,
        "speedup": 1.459
       },
       "prosa": {
        "n": 4,
        "min": 49.53,
        "median": 51.29,
        "max": 52.6,
        "mean": 51.18,
        "spread_pct": 6.0,
        "values": [
         50.68,
         49.53,
         51.91,
         52.6
        ],
        "acceptance": 59.7,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 228.2,
        "speedup": 1.49
       },
       "reasoning": {
        "n": 4,
        "min": 56.68,
        "median": 57.17,
        "max": 60.94,
        "mean": 57.99,
        "spread_pct": 7.5,
        "values": [
         56.68,
         56.94,
         57.4,
         60.94
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 240.2,
        "speedup": 1.659
       }
      },
      "overall": {
       "n": 12,
       "min": 47.88,
       "median": 51.99,
       "max": 60.94,
       "mean": 53.13,
       "spread_pct": 25.1,
       "values": [
        47.88,
        49.14,
        52.07,
        51.75,
        50.68,
        49.53,
        51.91,
        52.6,
        56.68,
        56.94,
        57.4,
        60.94
       ],
       "acceptance": 64.8,
       "mean_len": 2.27
      },
      "speedup": 1.506
     }
    },
    "q8": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 28.92,
        "median": 29.72,
        "max": 29.89,
        "mean": 29.56,
        "spread_pct": 3.2,
        "values": [
         28.92,
         29.55,
         29.89,
         29.88
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 266.3,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 29.2,
        "median": 29.62,
        "max": 29.79,
        "mean": 29.56,
        "spread_pct": 2.0,
        "values": [
         29.2,
         29.46,
         29.79,
         29.79
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 281.2,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 29.2,
        "median": 29.62,
        "max": 29.83,
        "mean": 29.57,
        "spread_pct": 2.1,
        "values": [
         29.2,
         29.45,
         29.83,
         29.79
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 295.2,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 28.92,
       "median": 29.67,
       "max": 29.89,
       "mean": 29.56,
       "spread_pct": 3.3,
       "values": [
        28.92,
        29.55,
        29.89,
        29.88,
        29.2,
        29.46,
        29.79,
        29.79,
        29.2,
        29.45,
        29.83,
        29.79
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 50.01,
        "median": 52.0,
        "max": 53.35,
        "mean": 51.84,
        "spread_pct": 6.4,
        "values": [
         50.01,
         50.66,
         53.35,
         53.34
        ],
        "acceptance": 72.1,
        "mean_len": 2.42,
        "pred_n": 256,
        "prompt_tps": 252.8,
        "speedup": 1.75
       },
       "prosa": {
        "n": 4,
        "min": 45.19,
        "median": 46.82,
        "max": 47.87,
        "mean": 46.68,
        "spread_pct": 5.7,
        "values": [
         45.19,
         45.97,
         47.87,
         47.68
        ],
        "acceptance": 59.5,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 265.6,
        "speedup": 1.581
       },
       "reasoning": {
        "n": 4,
        "min": 51.8,
        "median": 53.75,
        "max": 55.49,
        "mean": 53.7,
        "spread_pct": 6.9,
        "values": [
         51.8,
         53.04,
         54.45,
         55.49
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 271.1,
        "speedup": 1.815
       }
      },
      "overall": {
       "n": 12,
       "min": 45.19,
       "median": 51.23,
       "max": 55.49,
       "mean": 50.74,
       "spread_pct": 20.1,
       "values": [
        50.01,
        50.66,
        53.35,
        53.34,
        45.19,
        45.97,
        47.87,
        47.68,
        51.8,
        53.04,
        54.45,
        55.49
       ],
       "acceptance": 69.3,
       "mean_len": 2.37
      },
      "speedup": 1.727
     }
    }
   }
  },
  {
   "id": "2026-09-30-qwen38-27b-rocm-tensor-ctx",
   "title": "Kontextstufen 64k bis 256k, ROCm Tensor-Split, Qwen3.8-27B mit MTP",
   "date": "2026-09-30",
   "timestamp": "2026-09-30T13:32+02:00",
   "question": "Haelt die Empfehlung (ROCm, Tensor-Split ueber beide R9700, MTP n-max 2) ihre Geschwindigkeit, wenn der reservierte Kontext von 64k auf 256k waechst und der Prompt lang ist (ca. 3,5k Token)?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "7.2.4"
   },
   "model": {
    "Modell": "Qwen3.8-27B-UD-Q6_K (20,5 GiB, qwen35, dicht)",
    "Draft-Head": "eingebettet (blk.64), kein -md",
    "Build": "b11177 (0.5.0-dev), Mainline ROCm"
   },
   "method": {
    "Kontext": "--ctx-size 65536, 131072, 196608, 262144; Kontext nicht gefuellt",
    "Prompt": "ein langer Prompt, 3549 Token (3601 mit Chat-Template), Zusammenfassungsaufgabe",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false",
    "Messung": "1 Prompt x 4 Wiederholungen, 256 Tokens, ein Warmlauf, je Stufe ein Lauf",
    "Kennzahl": "Median der Einzelwerte",
    "Spekulation": "draft-mtp, spec-draft-n-max 2, 1 Slot, Tensor-Split"
   },
   "cmdline": "llama-server -m Qwen3.8-27B-UD-Q6_K.gguf --device ROCm0,ROCm1 --split-mode tensor --ctx-size N --flash-attn on --cache-type-k q8_0 --cache-type-v q8_0 --parallel 1 --spec-type draft-mtp --spec-draft-n-max 2",
   "backends": {
    "ctx64k": {
     "label": "Kontext 64k",
     "device": "ROCm0,ROCm1",
     "detail": "--ctx-size 65536"
    },
    "ctx128k": {
     "label": "Kontext 128k",
     "device": "ROCm0,ROCm1",
     "detail": "--ctx-size 131072"
    },
    "ctx192k": {
     "label": "Kontext 192k",
     "device": "ROCm0,ROCm1",
     "detail": "--ctx-size 196608"
    },
    "ctx256k": {
     "label": "Kontext 256k",
     "device": "ROCm0,ROCm1",
     "detail": "--ctx-size 262144"
    }
   },
   "configs": {
    "mtp2": {
     "label": "MTP n-max 2",
     "order": 1
    }
   },
   "prompts": {
    "lang": "Rund 3,5k Token Text zu WEG-Abrechnung, Ruecklage und Wasserkosten mit Bitte um zehn Stichpunkte samt wichtigster Zahl"
   },
   "notes": [
    "Median Generierung in t/s: 64k 63,2; 128k 62,5; 192k 62,5; 256k 62,1. Der reservierte Kontext kostet nur rund 2 Prozent, die Geschwindigkeit ist praktisch flach.",
    "Prefill des 3,5k-Prompts: 892, 883, 888, 887 t/s, ebenfalls unabhaengig von der Kontextgroesse. Das sind rund 4 s fuer den Prompt.",
    "VRAM je Karte in GiB: 64k 12,16 + 12,26; 128k 13,72 + 13,82; 192k 15,28 + 15,38; 256k 16,84 + 16,95. Je 64k Kontext kommen rund 1,56 GiB je Karte dazu. Auch bei 256k bleiben rund 15 GiB je Karte frei.",
    "Die Draft-Akzeptanz liegt mit 0,838 deutlich ueber den 0,64 der Kurzprompts (Lauf 2026-09-30-qwen38-27b-rocm-p2p). Der Prompt fordert eine Zusammenfassung mit Zahlen aus dem Text, die Antwort ist also stark vom Prompt abgeleitet und leicht zu raten. Die 62 bis 63 t/s sind deshalb eine Obergrenze und nicht mit den 52,8 t/s der Kurzprompts vergleichbar. Die Kontextstufen untereinander sind vergleichbar.",
    "Was die Reihe nicht zeigt: Der Kontext war nicht gefuellt, nur 3,5k Token lagen an. Ob die Generierung bei 64k, 128k oder 256k tatsaechlich belegten Tokens einbricht, ist nicht gemessen. Das betrifft vor allem den Attention-Teil im Tensor-Split und die Kommunikation zwischen den Karten.",
    "Grenzen: je Stufe nur ein Lauf, ein Prompt, ein Slot. Tensor-Split ist in llama.cpp als EXPERIMENTAL gekennzeichnet."
   ],
   "results": {
    "ctx128k": {
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "lang": {
        "n": 4,
        "min": 57.84,
        "median": 62.5,
        "max": 62.97,
        "mean": 61.45,
        "spread_pct": 8.2,
        "values": [
         57.84,
         62.91,
         62.97,
         62.09
        ],
        "acceptance": 83.8,
        "mean_len": 2.63,
        "pred_n": 256,
        "prompt_tps": 882.5,
        "speedup": null
       }
      },
      "overall": {
       "n": 4,
       "min": 57.84,
       "median": 62.5,
       "max": 62.97,
       "mean": 61.45,
       "spread_pct": 8.2,
       "values": [
        57.84,
        62.91,
        62.97,
        62.09
       ],
       "acceptance": 83.8,
       "mean_len": 2.63
      },
      "speedup": null
     }
    },
    "ctx192k": {
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "lang": {
        "n": 4,
        "min": 57.66,
        "median": 62.5,
        "max": 62.59,
        "mean": 61.31,
        "spread_pct": 7.9,
        "values": [
         57.66,
         62.59,
         62.59,
         62.41
        ],
        "acceptance": 83.8,
        "mean_len": 2.63,
        "pred_n": 256,
        "prompt_tps": 888.2,
        "speedup": null
       }
      },
      "overall": {
       "n": 4,
       "min": 57.66,
       "median": 62.5,
       "max": 62.59,
       "mean": 61.31,
       "spread_pct": 7.9,
       "values": [
        57.66,
        62.59,
        62.59,
        62.41
       ],
       "acceptance": 83.8,
       "mean_len": 2.63
      },
      "speedup": null
     }
    },
    "ctx256k": {
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "lang": {
        "n": 4,
        "min": 57.55,
        "median": 62.12,
        "max": 62.46,
        "mean": 61.06,
        "spread_pct": 7.9,
        "values": [
         57.55,
         62.46,
         62.19,
         62.05
        ],
        "acceptance": 83.8,
        "mean_len": 2.63,
        "pred_n": 256,
        "prompt_tps": 887.1,
        "speedup": null
       }
      },
      "overall": {
       "n": 4,
       "min": 57.55,
       "median": 62.12,
       "max": 62.46,
       "mean": 61.06,
       "spread_pct": 7.9,
       "values": [
        57.55,
        62.46,
        62.19,
        62.05
       ],
       "acceptance": 83.8,
       "mean_len": 2.63
      },
      "speedup": null
     }
    },
    "ctx64k": {
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "lang": {
        "n": 4,
        "min": 57.78,
        "median": 63.16,
        "max": 63.2,
        "mean": 61.82,
        "spread_pct": 8.6,
        "values": [
         57.78,
         63.19,
         63.2,
         63.13
        ],
        "acceptance": 83.8,
        "mean_len": 2.63,
        "pred_n": 256,
        "prompt_tps": 891.9,
        "speedup": null
       }
      },
      "overall": {
       "n": 4,
       "min": 57.78,
       "median": 63.16,
       "max": 63.2,
       "mean": 61.82,
       "spread_pct": 8.6,
       "values": [
        57.78,
        63.19,
        63.2,
        63.13
       ],
       "acceptance": 83.8,
       "mean_len": 2.63
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-09-30-qwen38-27b-rocm-p2p",
   "title": "Split-Mode und P2P auf ROCm mit zwei R9700, Qwen3.8-27B mit MTP",
   "date": "2026-09-30",
   "timestamp": "2026-09-30T13:09+02:00",
   "question": "Wie verhalten sich Layer- und Tensor-Split auf dem ROCm-Backend, und bringt GGML_CUDA_P2P=1 (Peer-Access zwischen den Karten) etwas?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "Anbindung": "je Karte eigener Root-Port am Threadripper, 32-GiB-BAR",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "7.2.4"
   },
   "model": {
    "Modell": "Qwen3.8-27B-UD-Q6_K (20,5 GiB, qwen35, dicht)",
    "Draft-Head": "eingebettet (blk.64), kein -md",
    "Build": "b11177 (0.5.0-dev), Mainline ROCm"
   },
   "method": {
    "Kontext": "262144 (nicht gefuellt), cache-type-k/v q8_0, flash-attn on, 1 Slot",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf, je Konfiguration ein Lauf",
    "Kennzahl": "Median der Einzelwerte",
    "Spekulation": "draft-mtp, spec-draft-n-max 2"
   },
   "cmdline": "[GGML_CUDA_P2P=1] llama-server -m Qwen3.8-27B-UD-Q6_K.gguf --device ROCm0[,ROCm1] --split-mode none|layer|tensor --ctx-size 262144 --flash-attn on --cache-type-k q8_0 --cache-type-v q8_0 --parallel 1 [--spec-type draft-mtp --spec-draft-n-max 2]",
   "backends": {
    "single": {
     "label": "1 Karte (none)",
     "device": "ROCm0",
     "detail": "--split-mode none, nur ROCm0."
    },
    "layer": {
     "label": "2 Karten, Layer-Split",
     "device": "ROCm0,ROCm1",
     "detail": "--split-mode layer, ohne GGML_CUDA_P2P."
    },
    "layer-p2p": {
     "label": "2 Karten, Layer-Split, P2P",
     "device": "ROCm0,ROCm1",
     "detail": "--split-mode layer, GGML_CUDA_P2P=1."
    },
    "tensor": {
     "label": "2 Karten, Tensor-Split",
     "device": "ROCm0,ROCm1",
     "detail": "--split-mode tensor (experimentell), ohne GGML_CUDA_P2P."
    },
    "tensor-p2p": {
     "label": "2 Karten, Tensor-Split, P2P",
     "device": "ROCm0,ROCm1",
     "detail": "--split-mode tensor, GGML_CUDA_P2P=1."
    },
    "tensor-p2p0": {
     "label": "2 Karten, Tensor-Split, P2P=0",
     "device": "ROCm0,ROCm1",
     "detail": "--split-mode tensor, GGML_CUDA_P2P=0 (Gegenprobe), nur mtp2."
    }
   },
   "configs": {
    "baseline": {
     "label": "ohne MTP",
     "order": 0
    },
    "mtp2": {
     "label": "MTP n-max 2",
     "order": 1
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Median in t/s (mtp2 / ohne MTP): 1 Karte 30,8 / 24,0; Layer-Split 38,0 / 24,0; Tensor-Split 52,8 / 34,8. Auf ROCm ist Tensor-Split die schnellste Variante, rund 71 Prozent ueber einer Karte mit MTP und rund 45 Prozent ohne MTP. Auf Vulkan (Lauf 2026-09-30-qwen38-27b-tensorsplit) war es umgekehrt: 25,5 / 13,1, die langsamste.",
    "Gegen die beste Vulkan-Variante (eine Karte, 38,7 t/s mit MTP, gleicher Tag, gleiche Flags) sind ROCm mit Tensor-Split und MTP rund 36 Prozent schneller (52,8 gegen 38,7).",
    "GGML_CUDA_P2P=1 hat keine messbare Wirkung: Tensor 52,75 ohne, 52,76 mit, 52,86 mit P2P=0 (Gegenprobe); Layer 37,95 ohne, 37,85 mit. Die Werte liegen innerhalb der Streuung. Im Serverlog steht zu P2P nichts, ob Peer-Access tatsaechlich aktiv ist, ist deshalb nicht belegt. Denkbar ist, dass die Tensor-Parallelisierung ihn ohnehin nutzt oder der Schalter in diesem Build nichts aendert. libggml-hip enthaelt GGML_CUDA_P2P und hipDeviceEnablePeerAccess, der Schalter existiert also.",
    "Die Ausnahme ist Layer mit P2P ohne MTP (22,7 gegen 24,0, Minimum 21,08). Bei einem Lauf je Konfiguration wird das als Streuung gewertet, nicht als Effekt.",
    "MTP bringt auf ROCm 1 Karte 1,28x, Layer 1,58x, Tensor 1,51x. Die Draft-Akzeptanz ist in allen Varianten gleich (0,639 bis 0,649).",
    "Die Einzelkarte ist auf ROCm mit MTP langsamer als auf Vulkan (30,8 gegen 38,7 t/s; ohne MTP 24,0 gegen 25,1). Das Modell belegt dort 30,34 GiB von 31,86, die Ursache des Einbruchs ist nicht untersucht. Dadurch faellt der Vorsprung der Mehrkartenvarianten gegenueber 'einer Karte' auf ROCm groesser aus, als er es gegenueber Vulkan waere.",
    "Prompt-Verarbeitung (Median in t/s): ohne MTP single 363, Layer 361, Tensor 263; mit MTP single 229, Layer 271, Tensor 252. Beim Prefill ist Tensor-Split ohne MTP also langsamer als eine Karte, beim Generieren schneller.",
    "VRAM-Belegung in GiB (mtp2): single 30,34 + 0,21; Layer 15,91 + 19,78; Tensor 16,84 + 16,95.",
    "Grenzen: je Konfiguration nur ein Lauf, Prompts mit rund 90 Tokens, Kontext nicht gefuellt, nur ein Slot. Tensor-Split ist in llama.cpp als EXPERIMENTAL gekennzeichnet; Stabilitaet ueber lange Sitzungen und tiefen Kontext ist nicht geprueft. Nicht gemessen: Mehrfach-Slots und Modelle, die nicht auf eine Karte passen."
   ],
   "results": {
    "layer": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 21.89,
        "median": 24.03,
        "max": 24.03,
        "mean": 23.49,
        "spread_pct": 8.9,
        "values": [
         21.89,
         24.03,
         24.03,
         24.02
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 340.2,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 23.8,
        "median": 24.01,
        "max": 24.02,
        "mean": 23.96,
        "spread_pct": 0.9,
        "values": [
         24.02,
         23.8,
         24.02,
         24.01
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 361.1,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 22.79,
        "median": 23.38,
        "max": 24.0,
        "mean": 23.39,
        "spread_pct": 5.2,
        "values": [
         22.95,
         22.79,
         23.81,
         24.0
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 420.8,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 21.89,
       "median": 24.01,
       "max": 24.03,
       "mean": 23.61,
       "spread_pct": 8.9,
       "values": [
        21.89,
        24.03,
        24.03,
        24.02,
        24.02,
        23.8,
        24.02,
        24.01,
        22.95,
        22.79,
        23.81,
        24.0
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 33.28,
        "median": 36.7,
        "max": 37.93,
        "mean": 36.15,
        "spread_pct": 12.7,
        "values": [
         33.28,
         35.46,
         37.93,
         37.93
        ],
        "acceptance": 59.2,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 240.4,
        "speedup": 1.527
       },
       "prosa": {
        "n": 4,
        "min": 37.91,
        "median": 37.95,
        "max": 37.99,
        "mean": 37.95,
        "spread_pct": 0.2,
        "values": [
         37.97,
         37.99,
         37.93,
         37.91
        ],
        "acceptance": 59.5,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 270.8,
        "speedup": 1.581
       },
       "reasoning": {
        "n": 4,
        "min": 43.25,
        "median": 44.1,
        "max": 44.1,
        "mean": 43.89,
        "spread_pct": 1.9,
        "values": [
         44.1,
         44.1,
         43.25,
         44.1
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 324.0,
        "speedup": 1.886
       }
      },
      "overall": {
       "n": 12,
       "min": 33.28,
       "median": 37.95,
       "max": 44.1,
       "mean": 39.33,
       "spread_pct": 28.5,
       "values": [
        33.28,
        35.46,
        37.93,
        37.93,
        37.97,
        37.99,
        37.93,
        37.91,
        44.1,
        44.1,
        43.25,
        44.1
       ],
       "acceptance": 64.9,
       "mean_len": 2.28
      },
      "speedup": 1.581
     }
    },
    "layer-p2p": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 21.84,
        "median": 23.93,
        "max": 24.02,
        "mean": 23.43,
        "spread_pct": 9.1,
        "values": [
         21.84,
         24.02,
         23.92,
         23.94
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 326.7,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 21.46,
        "median": 23.78,
        "max": 24.01,
        "mean": 23.26,
        "spread_pct": 10.7,
        "values": [
         24.01,
         23.56,
         24.0,
         21.46
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 357.9,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 21.08,
        "median": 21.33,
        "max": 21.53,
        "mean": 21.32,
        "spread_pct": 2.1,
        "values": [
         21.18,
         21.08,
         21.53,
         21.48
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 364.8,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 21.08,
       "median": 22.7,
       "max": 24.02,
       "mean": 22.67,
       "spread_pct": 12.9,
       "values": [
        21.84,
        24.02,
        23.92,
        23.94,
        24.01,
        23.56,
        24.0,
        21.46,
        21.18,
        21.08,
        21.53,
        21.48
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 32.75,
        "median": 36.9,
        "max": 37.83,
        "mean": 36.1,
        "spread_pct": 13.8,
        "values": [
         32.75,
         36.0,
         37.83,
         37.81
        ],
        "acceptance": 59.2,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 238.9,
        "speedup": 1.542
       },
       "prosa": {
        "n": 4,
        "min": 37.23,
        "median": 37.85,
        "max": 37.86,
        "mean": 37.7,
        "spread_pct": 1.7,
        "values": [
         37.23,
         37.85,
         37.84,
         37.86
        ],
        "acceptance": 59.5,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 268.9,
        "speedup": 1.592
       },
       "reasoning": {
        "n": 4,
        "min": 44.04,
        "median": 44.05,
        "max": 44.07,
        "mean": 44.05,
        "spread_pct": 0.1,
        "values": [
         44.04,
         44.04,
         44.06,
         44.07
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 321.0,
        "speedup": 2.065
       }
      },
      "overall": {
       "n": 12,
       "min": 32.75,
       "median": 37.85,
       "max": 44.07,
       "mean": 39.28,
       "spread_pct": 29.9,
       "values": [
        32.75,
        36.0,
        37.83,
        37.81,
        37.23,
        37.85,
        37.84,
        37.86,
        44.04,
        44.04,
        44.06,
        44.07
       ],
       "acceptance": 64.9,
       "mean_len": 2.28
      },
      "speedup": 1.667
     }
    },
    "single": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 23.06,
        "median": 23.74,
        "max": 24.03,
        "mean": 23.64,
        "spread_pct": 4.1,
        "values": [
         23.49,
         23.06,
         23.99,
         24.03
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 345.6,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 24.04,
        "median": 24.04,
        "max": 24.04,
        "mean": 24.04,
        "spread_pct": 0.0,
        "values": [
         24.04,
         24.04,
         24.04,
         24.04
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 363.2,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 24.03,
        "median": 24.03,
        "max": 24.04,
        "mean": 24.03,
        "spread_pct": 0.0,
        "values": [
         24.03,
         24.04,
         24.03,
         24.03
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 423.3,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 23.06,
       "median": 24.03,
       "max": 24.04,
       "mean": 23.9,
       "spread_pct": 4.1,
       "values": [
        23.49,
        23.06,
        23.99,
        24.03,
        24.04,
        24.04,
        24.04,
        24.04,
        24.03,
        24.04,
        24.03,
        24.03
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 28.28,
        "median": 30.51,
        "max": 30.85,
        "mean": 30.04,
        "spread_pct": 8.4,
        "values": [
         28.28,
         30.26,
         30.75,
         30.85
        ],
        "acceptance": 58.3,
        "mean_len": 2.15,
        "pred_n": 256,
        "prompt_tps": 214.9,
        "speedup": 1.285
       },
       "prosa": {
        "n": 4,
        "min": 30.38,
        "median": 30.52,
        "max": 30.8,
        "mean": 30.55,
        "spread_pct": 1.4,
        "values": [
         30.8,
         30.54,
         30.38,
         30.49
        ],
        "acceptance": 57.7,
        "mean_len": 2.14,
        "pred_n": 256,
        "prompt_tps": 228.4,
        "speedup": 1.27
       },
       "reasoning": {
        "n": 4,
        "min": 35.56,
        "median": 36.13,
        "max": 36.18,
        "mean": 36.0,
        "spread_pct": 1.7,
        "values": [
         35.56,
         36.12,
         36.18,
         36.14
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 277.3,
        "speedup": 1.504
       }
      },
      "overall": {
       "n": 12,
       "min": 28.28,
       "median": 30.78,
       "max": 36.18,
       "mean": 32.2,
       "spread_pct": 25.7,
       "values": [
        28.28,
        30.26,
        30.75,
        30.85,
        30.8,
        30.54,
        30.38,
        30.49,
        35.56,
        36.12,
        36.18,
        36.14
       ],
       "acceptance": 63.9,
       "mean_len": 2.26
      },
      "speedup": 1.281
     }
    },
    "tensor": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 32.77,
        "median": 34.84,
        "max": 34.93,
        "mean": 34.35,
        "spread_pct": 6.2,
        "values": [
         32.77,
         34.93,
         34.89,
         34.8
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 262.2,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 34.79,
        "median": 34.86,
        "max": 34.86,
        "mean": 34.84,
        "spread_pct": 0.2,
        "values": [
         34.86,
         34.86,
         34.86,
         34.79
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 263.4,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 34.13,
        "median": 34.83,
        "max": 34.85,
        "mean": 34.66,
        "spread_pct": 2.1,
        "values": [
         34.84,
         34.85,
         34.83,
         34.13
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 268.3,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 32.77,
       "median": 34.84,
       "max": 34.93,
       "mean": 34.62,
       "spread_pct": 6.2,
       "values": [
        32.77,
        34.93,
        34.89,
        34.8,
        34.86,
        34.86,
        34.86,
        34.79,
        34.84,
        34.85,
        34.83,
        34.13
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 48.1,
        "median": 50.67,
        "max": 52.13,
        "mean": 50.39,
        "spread_pct": 8.0,
        "values": [
         48.1,
         49.21,
         52.13,
         52.12
        ],
        "acceptance": 58.6,
        "mean_len": 2.15,
        "pred_n": 256,
        "prompt_tps": 220.5,
        "speedup": 1.454
       },
       "prosa": {
        "n": 4,
        "min": 52.47,
        "median": 52.75,
        "max": 53.1,
        "mean": 52.77,
        "spread_pct": 1.2,
        "values": [
         53.1,
         52.75,
         52.74,
         52.47
        ],
        "acceptance": 59.7,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 251.5,
        "speedup": 1.513
       },
       "reasoning": {
        "n": 4,
        "min": 60.96,
        "median": 61.03,
        "max": 61.21,
        "mean": 61.06,
        "spread_pct": 0.4,
        "values": [
         60.99,
         61.06,
         60.96,
         61.21
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 256.3,
        "speedup": 1.752
       }
      },
      "overall": {
       "n": 12,
       "min": 48.1,
       "median": 52.75,
       "max": 61.21,
       "mean": 54.74,
       "spread_pct": 24.9,
       "values": [
        48.1,
        49.21,
        52.13,
        52.12,
        53.1,
        52.75,
        52.74,
        52.47,
        60.99,
        61.06,
        60.96,
        61.21
       ],
       "acceptance": 64.8,
       "mean_len": 2.27
      },
      "speedup": 1.514
     }
    },
    "tensor-p2p": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 33.19,
        "median": 34.67,
        "max": 35.08,
        "mean": 34.4,
        "spread_pct": 5.5,
        "values": [
         33.19,
         34.3,
         35.08,
         35.04
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 231.7,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 34.82,
        "median": 34.9,
        "max": 35.01,
        "mean": 34.91,
        "spread_pct": 0.6,
        "values": [
         35.01,
         34.94,
         34.82,
         34.86
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 264.9,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 34.74,
        "median": 34.82,
        "max": 34.88,
        "mean": 34.81,
        "spread_pct": 0.4,
        "values": [
         34.74,
         34.88,
         34.78,
         34.86
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 269.6,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 33.19,
       "median": 34.86,
       "max": 35.08,
       "mean": 34.71,
       "spread_pct": 5.4,
       "values": [
        33.19,
        34.3,
        35.08,
        35.04,
        35.01,
        34.94,
        34.82,
        34.86,
        34.74,
        34.88,
        34.78,
        34.86
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 47.52,
        "median": 50.62,
        "max": 52.17,
        "mean": 50.23,
        "spread_pct": 9.2,
        "values": [
         47.52,
         49.09,
         52.17,
         52.14
        ],
        "acceptance": 58.6,
        "mean_len": 2.15,
        "pred_n": 256,
        "prompt_tps": 221.0,
        "speedup": 1.46
       },
       "prosa": {
        "n": 4,
        "min": 52.62,
        "median": 52.76,
        "max": 53.32,
        "mean": 52.86,
        "spread_pct": 1.3,
        "values": [
         53.32,
         52.77,
         52.62,
         52.74
        ],
        "acceptance": 59.7,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 252.5,
        "speedup": 1.512
       },
       "reasoning": {
        "n": 4,
        "min": 60.7,
        "median": 60.96,
        "max": 61.22,
        "mean": 60.96,
        "spread_pct": 0.8,
        "values": [
         60.78,
         60.7,
         61.14,
         61.22
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 256.6,
        "speedup": 1.751
       }
      },
      "overall": {
       "n": 12,
       "min": 47.52,
       "median": 52.76,
       "max": 61.22,
       "mean": 54.68,
       "spread_pct": 26.0,
       "values": [
        47.52,
        49.09,
        52.17,
        52.14,
        53.32,
        52.77,
        52.62,
        52.74,
        60.78,
        60.7,
        61.14,
        61.22
       ],
       "acceptance": 64.8,
       "mean_len": 2.27
      },
      "speedup": 1.513
     }
    },
    "tensor-p2p0": {
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 50.64,
        "median": 52.2,
        "max": 52.23,
        "mean": 51.82,
        "spread_pct": 3.0,
        "values": [
         50.64,
         52.23,
         52.2,
         52.2
        ],
        "acceptance": 58.6,
        "mean_len": 2.15,
        "pred_n": 256,
        "prompt_tps": 251.6,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 52.74,
        "median": 52.86,
        "max": 53.35,
        "mean": 52.95,
        "spread_pct": 1.1,
        "values": [
         53.35,
         52.83,
         52.88,
         52.74
        ],
        "acceptance": 59.7,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 252.0,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 60.74,
        "median": 60.85,
        "max": 60.97,
        "mean": 60.85,
        "spread_pct": 0.4,
        "values": [
         60.79,
         60.74,
         60.97,
         60.91
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 256.3,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 50.64,
       "median": 52.86,
       "max": 60.97,
       "mean": 55.21,
       "spread_pct": 19.6,
       "values": [
        50.64,
        52.23,
        52.2,
        52.2,
        53.35,
        52.83,
        52.88,
        52.74,
        60.79,
        60.74,
        60.97,
        60.91
       ],
       "acceptance": 64.8,
       "mean_len": 2.27
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-09-30-qwen38-27b-tensorsplit",
   "title": "Split-Mode none/layer/tensor mit zwei R9700, Qwen3.8-27B mit MTP",
   "date": "2026-09-30",
   "timestamp": "2026-09-30T12:51+02:00",
   "question": "Ist qwen3.8-27b-code mit --split-mode tensor ueber zwei R9700 schneller als auf einer Karte oder mit Layer-Split?",
   "machine": {
    "GPU": "2x AMD Radeon AI PRO R9700, gfx1201, je 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0"
   },
   "model": {
    "Modell": "Qwen3.8-27B-UD-Q6_K (20,5 GiB, qwen35, dicht)",
    "Draft-Head": "eingebettet (blk.64), kein -md",
    "Build": "b11177 (0.5.0-dev), Mainline Vulkan"
   },
   "method": {
    "Kontext": "262144 (nicht gefuellt), cache-type-k/v q8_0, flash-attn on, 1 Slot",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf, je Konfiguration ein Lauf",
    "Kennzahl": "Median der Einzelwerte",
    "Spekulation": "draft-mtp, spec-draft-n-max 2"
   },
   "cmdline": "llama-server -m Qwen3.8-27B-UD-Q6_K.gguf --device Vulkan0[,Vulkan1] --split-mode none|layer|tensor --ctx-size 262144 --flash-attn on --cache-type-k q8_0 --cache-type-v q8_0 --parallel 1 [--spec-type draft-mtp --spec-draft-n-max 2]",
   "backends": {
    "single": {
     "label": "1 Karte (none)",
     "device": "Vulkan0",
     "detail": "--split-mode none, nur Vulkan0. Entspricht dem bisherigen Preset."
    },
    "layer": {
     "label": "2 Karten, Layer-Split",
     "device": "Vulkan0,Vulkan1",
     "detail": "--split-mode layer (Default), Gewichte und KV schichtweise, pipelined."
    },
    "tensor": {
     "label": "2 Karten, Tensor-Split",
     "device": "Vulkan0,Vulkan1",
     "detail": "--split-mode tensor (experimentell), Gewichte und KV parallelisiert."
    }
   },
   "configs": {
    "baseline": {
     "label": "ohne MTP",
     "order": 0
    },
    "mtp2": {
     "label": "MTP n-max 2",
     "order": 1
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Median in t/s (mtp2 / ohne MTP): 1 Karte 38,7 / 25,1; Layer-Split 36,1 / 20,7; Tensor-Split 25,5 / 13,1. Tensor-Split ist damit die langsamste Variante, rund 34 Prozent unter einer Karte mit MTP und rund 48 Prozent ohne MTP.",
    "Das Modell (20,5 GiB) passt samt KV bei ctx 262144 auf eine Karte (30,25 GiB belegt). Eine zweite Karte bringt hier keine Bandbreite, nur Synchronisationskosten zwischen den Karten.",
    "Der Layer-Split kostet gegenueber einer Karte rund 7 Prozent mit MTP und rund 18 Prozent ohne MTP. Tensor-Split zusaetzlich ein Vielfaches davon.",
    "Die Draft-Akzeptanz ist in allen drei Varianten gleich (0,637 bis 0,644). Der Unterschied im Durchsatz kommt aus dem Vorwaertslauf, nicht aus den Drafts.",
    "Prompt-Verarbeitung (Median in t/s, mtp2): 1 Karte 247, Layer 221, Tensor 158.",
    "VRAM-Belegung je Karte in GiB (mtp2): 1 Karte 30,25 + 0,10; Layer 18,48 + 14,98; Tensor 15,54 + 15,79. Tensor verteilt gleichmaessig, Layer ungleich.",
    "Die Messung ist mit einem Slot gelaufen. Ob Tensor-Split bei mehreren parallelen Slots oder bei einem Modell, das nicht auf eine Karte passt (z. B. qwen3.8-flash-next), anders aussieht, ist nicht gemessen.",
    "Der Median mtp2 fuer eine Karte liegt mit 38,7 unter den 42,5 t/s der Reihe vom 2026-09-29 (gleiche Flags, gleicher Build). Die Einzelwerte streuen stark (36,7 bis 45,3, je nach Prompt: reasoning am schnellsten). Die Ursache der Abweichung ist nicht untersucht.",
    "Grenzen: je Konfiguration nur ein Lauf, Prompts mit rund 90 Tokens, Kontext nicht gefuellt. Tiefer Kontext ist nicht gemessen. mtp-bench.sh ist gegenueber dem Skript vom 2026-09-29 um SPLIT und Summen-VRAM beider Karten erweitert."
   ],
   "results": {
    "layer": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 20.13,
        "median": 20.24,
        "max": 20.61,
        "mean": 20.31,
        "spread_pct": 2.4,
        "values": [
         20.61,
         20.13,
         20.3,
         20.18
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 220.8,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 20.6,
        "median": 20.68,
        "max": 20.85,
        "mean": 20.7,
        "spread_pct": 1.2,
        "values": [
         20.69,
         20.6,
         20.66,
         20.85
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 223.1,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 20.67,
        "median": 21.04,
        "max": 21.32,
        "mean": 21.01,
        "spread_pct": 3.1,
        "values": [
         20.87,
         20.67,
         21.32,
         21.2
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 278.8,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 20.13,
       "median": 20.67,
       "max": 21.32,
       "mean": 20.67,
       "spread_pct": 5.7,
       "values": [
        20.61,
        20.13,
        20.3,
        20.18,
        20.69,
        20.6,
        20.66,
        20.85,
        20.87,
        20.67,
        21.32,
        21.2
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 34.86,
        "median": 35.03,
        "max": 35.3,
        "mean": 35.05,
        "spread_pct": 1.3,
        "values": [
         34.86,
         35.18,
         34.88,
         35.3
        ],
        "acceptance": 57.4,
        "mean_len": 2.13,
        "pred_n": 256,
        "prompt_tps": 215.1,
        "speedup": 1.731
       },
       "prosa": {
        "n": 4,
        "min": 35.47,
        "median": 36.05,
        "max": 36.27,
        "mean": 35.96,
        "spread_pct": 2.2,
        "values": [
         35.47,
         36.27,
         35.96,
         36.15
        ],
        "acceptance": 60.2,
        "mean_len": 2.19,
        "pred_n": 256,
        "prompt_tps": 221.4,
        "speedup": 1.743
       },
       "reasoning": {
        "n": 4,
        "min": 41.49,
        "median": 41.83,
        "max": 42.19,
        "mean": 41.83,
        "spread_pct": 1.7,
        "values": [
         41.49,
         41.51,
         42.19,
         42.15
        ],
        "acceptance": 77.5,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 274.7,
        "speedup": 1.988
       }
      },
      "overall": {
       "n": 12,
       "min": 34.86,
       "median": 36.05,
       "max": 42.19,
       "mean": 37.62,
       "spread_pct": 20.3,
       "values": [
        34.86,
        35.18,
        34.88,
        35.3,
        35.47,
        36.27,
        35.96,
        36.15,
        41.49,
        41.51,
        42.19,
        42.15
       ],
       "acceptance": 64.4,
       "mean_len": 2.27
      },
      "speedup": 1.744
     }
    },
    "single": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 25.13,
        "median": 25.15,
        "max": 25.17,
        "mean": 25.15,
        "spread_pct": 0.2,
        "values": [
         25.13,
         25.17,
         25.16,
         25.14
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 281.8,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 25.09,
        "median": 25.1,
        "max": 25.12,
        "mean": 25.11,
        "spread_pct": 0.1,
        "values": [
         25.09,
         25.1,
         25.11,
         25.12
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 284.4,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 25.05,
        "median": 25.1,
        "max": 25.11,
        "mean": 25.09,
        "spread_pct": 0.2,
        "values": [
         25.05,
         25.11,
         25.1,
         25.11
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 358.3,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 25.05,
       "median": 25.11,
       "max": 25.17,
       "mean": 25.12,
       "spread_pct": 0.5,
       "values": [
        25.13,
        25.17,
        25.16,
        25.14,
        25.09,
        25.1,
        25.11,
        25.12,
        25.05,
        25.11,
        25.1,
        25.11
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 36.67,
        "median": 37.75,
        "max": 37.85,
        "mean": 37.5,
        "spread_pct": 3.1,
        "values": [
         36.67,
         37.69,
         37.81,
         37.85
        ],
        "acceptance": 56.2,
        "mean_len": 2.12,
        "pred_n": 256,
        "prompt_tps": 243.6,
        "speedup": 1.501
       },
       "prosa": {
        "n": 4,
        "min": 37.92,
        "median": 38.72,
        "max": 38.96,
        "mean": 38.58,
        "spread_pct": 2.7,
        "values": [
         37.92,
         38.61,
         38.96,
         38.83
        ],
        "acceptance": 59.5,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 243.2,
        "speedup": 1.543
       },
       "reasoning": {
        "n": 4,
        "min": 44.69,
        "median": 45.09,
        "max": 45.28,
        "mean": 45.04,
        "spread_pct": 1.3,
        "values": [
         44.69,
         45.06,
         45.28,
         45.13
        ],
        "acceptance": 77.5,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 310.2,
        "speedup": 1.796
       }
      },
      "overall": {
       "n": 12,
       "min": 36.67,
       "median": 38.72,
       "max": 45.28,
       "mean": 40.37,
       "spread_pct": 22.2,
       "values": [
        36.67,
        37.69,
        37.81,
        37.85,
        37.92,
        38.61,
        38.96,
        38.83,
        44.69,
        45.06,
        45.28,
        45.13
       ],
       "acceptance": 63.7,
       "mean_len": 2.26
      },
      "speedup": 1.542
     }
    },
    "tensor": {
     "baseline": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 11.62,
        "median": 13.09,
        "max": 14.06,
        "mean": 12.97,
        "spread_pct": 18.6,
        "values": [
         13.0,
         11.62,
         14.06,
         13.18
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 152.1,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 11.44,
        "median": 12.08,
        "max": 14.18,
        "mean": 12.44,
        "spread_pct": 22.7,
        "values": [
         11.44,
         12.64,
         11.52,
         14.18
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 154.6,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 11.09,
        "median": 13.88,
        "max": 14.17,
        "mean": 13.26,
        "spread_pct": 22.2,
        "values": [
         14.14,
         11.09,
         13.62,
         14.17
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 194.6,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 11.09,
       "median": 13.09,
       "max": 14.18,
       "mean": 12.89,
       "spread_pct": 23.6,
       "values": [
        13.0,
        11.62,
        14.06,
        13.18,
        11.44,
        12.64,
        11.52,
        14.18,
        14.14,
        11.09,
        13.62,
        14.17
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 22.59,
        "median": 24.58,
        "max": 25.62,
        "mean": 24.34,
        "spread_pct": 12.3,
        "values": [
         22.59,
         25.62,
         25.32,
         23.83
        ],
        "acceptance": 58.3,
        "mean_len": 2.15,
        "pred_n": 256,
        "prompt_tps": 154.2,
        "speedup": 1.878
       },
       "prosa": {
        "n": 4,
        "min": 23.18,
        "median": 23.86,
        "max": 26.14,
        "mean": 24.26,
        "spread_pct": 12.4,
        "values": [
         26.14,
         23.18,
         23.19,
         24.52
        ],
        "acceptance": 59.7,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 157.7,
        "speedup": 1.975
       },
       "reasoning": {
        "n": 4,
        "min": 26.1,
        "median": 28.32,
        "max": 29.05,
        "mean": 27.95,
        "spread_pct": 10.4,
        "values": [
         26.1,
         28.84,
         27.8,
         29.05
        ],
        "acceptance": 76.6,
        "mean_len": 2.51,
        "pred_n": 256,
        "prompt_tps": 194.8,
        "speedup": 2.04
       }
      },
      "overall": {
       "n": 12,
       "min": 22.59,
       "median": 25.47,
       "max": 29.05,
       "mean": 25.52,
       "spread_pct": 25.4,
       "values": [
        22.59,
        25.62,
        25.32,
        23.83,
        26.14,
        23.18,
        23.19,
        24.52,
        26.1,
        28.84,
        27.8,
        29.05
       ],
       "acceptance": 64.3,
       "mean_len": 2.27
      },
      "speedup": 1.946
     }
    }
   }
  },
  {
   "id": "2026-09-29-qwen38-flashnext-router",
   "title": "Flash-Next nach dem Update, Router-Preset gegen 1 Slot",
   "date": "2026-09-29",
   "timestamp": "2026-09-29T14:50+02:00",
   "question": "Ist Qwen3.8-Flash-Next nach dem llama.cpp-Update und dem RAM-Upgrade (61 auf 123 GiB) langsamer geworden, und was kostet das Router-Preset mit 3 Slots gegenueber der Reihe vom 2026-09-13?",
   "machine": {
    "GPU": "AMD Radeon AI PRO R9700, gfx1201, 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "123 GiB nutzbar (vorher 61 GiB)",
    "OS": "Ubuntu 26.04, Kernel 7.0"
   },
   "model": {
    "Modell": "Qwen3.8-Flash-Next UD-Q2_K_XL (177B MoE, qwen4exp)",
    "Draft-Head": "externer Shared-Head mtp-...-Q8_0.gguf (-md)",
    "Build": "vulkan-mtp b10909 (Unsloth-Fork), unveraendert seit 2026-09-13"
   },
   "method": {
    "Kontext": "262144, cache-type-k/v q8_0, --fit on, --load-mode none",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf, je Konfiguration ein Lauf",
    "Kennzahl": "Median der Einzelwerte",
    "Router": "Preset server-vulkan-mtp, --cache-ram 65536, Katalogoptionen parallel 3 und kv-unified, mtp2"
   },
   "cmdline": "vulkan-p1: llama-server -m ...Flash-Next-UD-Q2_K_XL-00001-of-00003.gguf --ctx-size 262144 --fit on --cache-type-k q8_0 --cache-type-v q8_0 --load-mode none --parallel 1 [-md MTP/... --spec-type draft-mtp --spec-draft-n-max 2]. router: llama-launcher start server-vulkan-mtp, Abfrage ueber /completion mit model=qwen3.8-flash-next.",
   "backends": {
    "vulkan-p1": {
     "label": "Standalone, 1 Slot",
     "device": "Vulkan0",
     "detail": "Gleiches Skript wie 2026-09-13, heute nachgemessen. Bezug fuer den Speedup."
    },
    "router": {
     "label": "Router-Preset, 3 Slots",
     "device": "Vulkan0",
     "detail": "server-vulkan-mtp mit parallel 3 und kv-unified, ueber Port 8898 abgefragt."
    }
   },
   "configs": {
    "baseline": {
     "label": "ohne MTP",
     "order": 0
    },
    "mtp2": {
     "label": "MTP n-max 2",
     "order": 1
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Flash-Next ist nicht langsamer geworden. Standalone mit 1 Slot heute: 23,7 t/s ohne MTP und 32,6 t/s mit mtp2 (1,38x). Am 2026-09-13 waren es 21,3 und 31,4 t/s. Der Build ist derselbe (b10909), die Abweichung von +11 und +4 Prozent liegt im Streubereich der Reihe.",
    "Das Router-Preset mit 3 Slots kommt auf 29,6 t/s (mtp2), also rund 9 Prozent unter dem Lauf mit 1 Slot. Der Einbruch ist damit deutlich kleiner als beim dichten Qwen3.8-27B, wo 3 Slots rund 35 Prozent kosteten. Beim MoE spielt die Verifikation mit Draft-Tokens vermutlich eine kleinere Rolle, weil die Gewichte ohnehin teils ueber die CPU laufen; belegt ist das nicht.",
    "Akzeptanz der Drafts ist gleich (0,68 bei 1 Slot, 0,70 im Router), der Unterschied kommt also nicht aus schlechteren Drafts.",
    "Speicherbild im Router-Lauf: VRAM-Spitze 31,85 GiB (Karte voll), GTT-Spitze 27,35 GiB, freier RAM nie unter 90 GiB. Das RAM-Upgrade war fuer Flash-Next nicht noetig, ein Vorteil im Durchsatz ist nicht messbar.",
    "Der Vergleich mit dem RAM-Upgrade ist nicht sauber getrennt: gemessen wurde nur vorher und nachher, ohne zu wissen, ob die Bestueckung (Kanaele, Takt) sich ausserdem geaendert hat. dmidecode braucht sudo und wurde nicht ausgefuehrt.",
    "Gleichzeitig wurde in beiden Router-Presets --cache-ram von 24576 auf 65536 gesetzt. Ein Geschwindigkeitsgewinn dadurch ist mit diesen Kurzprompts nicht messbar, denn der Cache greift erst bei langen Sitzungen mit Prompt-Wechsel. Im Router-Log stand siebenmal 'prompt state size ... exceeds cache size limit, skipping' bei Zustaenden von 18 bis 33 GiB (27b-code, ctx 262144).",
    "Grenzen: je Konfiguration ein Lauf, Prompts mit unter 100 Tokens, Kontext nicht gefuellt. Aussagen zu tiefem Kontext sind daraus nicht ableitbar. bench-router.py misst ueber den Router, mtp-bench.sh startet den Server standalone."
   ],
   "results": {
    "router": {
     "mtp2": {
      "vram_gib": null,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 27.36,
        "median": 30.39,
        "max": 33.94,
        "mean": 30.52,
        "spread_pct": 21.7,
        "values": [
         33.94,
         27.61,
         33.18,
         27.36
        ],
        "acceptance": 69.5,
        "mean_len": 2.37,
        "pred_n": 256,
        "prompt_tps": 101.6,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 29.12,
        "median": 29.61,
        "max": 32.4,
        "mean": 30.19,
        "spread_pct": 11.1,
        "values": [
         29.68,
         29.12,
         32.4,
         29.55
        ],
        "acceptance": 60.2,
        "mean_len": 2.19,
        "pred_n": 256,
        "prompt_tps": 101.0,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 27.8,
        "median": 33.18,
        "max": 37.65,
        "mean": 32.95,
        "spread_pct": 29.7,
        "values": [
         37.04,
         29.31,
         27.8,
         37.65
        ],
        "acceptance": 79.2,
        "mean_len": 2.56,
        "pred_n": 256,
        "prompt_tps": 123.3,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 27.36,
       "median": 29.61,
       "max": 37.65,
       "mean": 31.22,
       "spread_pct": 34.8,
       "values": [
        33.94,
        27.61,
        33.18,
        27.36,
        29.68,
        29.12,
        32.4,
        29.55,
        37.04,
        29.31,
        27.8,
        37.65
       ],
       "acceptance": 69.1,
       "mean_len": 2.36
      },
      "speedup": null
     }
    },
    "vulkan-p1": {
     "baseline": {
      "vram_gib": 30.75,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 20.71,
        "median": 23.61,
        "max": 25.03,
        "mean": 23.24,
        "spread_pct": 18.3,
        "values": [
         25.03,
         24.84,
         20.71,
         22.39
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 112.3,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 22.57,
        "median": 23.93,
        "max": 25.44,
        "mean": 23.97,
        "spread_pct": 12.0,
        "values": [
         24.9,
         22.57,
         25.44,
         22.96
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 112.3,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 18.89,
        "median": 22.79,
        "max": 25.27,
        "mean": 22.44,
        "spread_pct": 28.0,
        "values": [
         24.36,
         25.27,
         18.89,
         21.23
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 137.0,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 18.89,
       "median": 23.66,
       "max": 25.44,
       "mean": 23.22,
       "spread_pct": 27.7,
       "values": [
        25.03,
        24.84,
        20.71,
        22.39,
        24.9,
        22.57,
        25.44,
        22.96,
        24.36,
        25.27,
        18.89,
        21.23
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": 31.42,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 30.06,
        "median": 31.87,
        "max": 34.62,
        "mean": 32.11,
        "spread_pct": 14.3,
        "values": [
         33.55,
         30.2,
         30.06,
         34.62
        ],
        "acceptance": 67.6,
        "mean_len": 2.33,
        "pred_n": 256,
        "prompt_tps": 108.6,
        "speedup": 1.35
       },
       "prosa": {
        "n": 4,
        "min": 29.14,
        "median": 31.88,
        "max": 32.79,
        "mean": 31.42,
        "spread_pct": 11.4,
        "values": [
         31.31,
         32.79,
         29.14,
         32.45
        ],
        "acceptance": 60.2,
        "mean_len": 2.18,
        "pred_n": 256,
        "prompt_tps": 109.5,
        "speedup": 1.332
       },
       "reasoning": {
        "n": 4,
        "min": 29.51,
        "median": 38.97,
        "max": 40.21,
        "mean": 36.92,
        "spread_pct": 27.5,
        "values": [
         38.37,
         39.57,
         40.21,
         29.51
        ],
        "acceptance": 85.6,
        "mean_len": 2.67,
        "pred_n": 256,
        "prompt_tps": 133.7,
        "speedup": 1.71
       }
      },
      "overall": {
       "n": 12,
       "min": 29.14,
       "median": 32.62,
       "max": 40.21,
       "mean": 33.48,
       "spread_pct": 33.9,
       "values": [
        33.55,
        30.2,
        30.06,
        34.62,
        31.31,
        32.79,
        29.14,
        32.45,
        38.37,
        39.57,
        40.21,
        29.51
       ],
       "acceptance": 70.2,
       "mean_len": 2.38
      },
      "speedup": 1.379
     }
    }
   }
  },
  {
   "id": "2026-09-29-qwen38-27b-slots-build",
   "title": "Slotzahl, kv-unified, mmproj und Build, Qwen3.8-27B mit MTP",
   "date": "2026-09-29",
   "timestamp": "2026-09-29T13:39+02:00",
   "question": "Warum fuehlt sich das Preset qwen3.8-27b-code (ctx 262144) nach dem llama.cpp-Update langsam an: Build, Slotzahl, --kv-unified oder mmproj?",
   "machine": {
    "GPU": "AMD Radeon AI PRO R9700, gfx1201, 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "61 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0"
   },
   "model": {
    "Modell": "Qwen3.8-27B-UD-Q6_K (20,5 GiB, qwen35, dicht)",
    "Draft-Head": "eingebettet (blk.64), kein -md",
    "mmproj": "mmproj-Qwen3.8-27B-Q8_0.gguf, nur in einer Konfiguration je Slotzahl",
    "Build neu": "b11177 (0.5.0-dev), Mainline Vulkan",
    "Build alt": "b10909 (0.4.0-dev), Unsloth-Fork, vulkan-mtp"
   },
   "method": {
    "Kontext": "262144 (nicht gefuellt), cache-type-k/v q8_0, flash-attn on",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen, 256 Tokens, ein Warmlauf, je Konfiguration ein Lauf",
    "Kennzahl": "Median der Einzelwerte",
    "Spekulation": "draft-mtp, spec-draft-n-max 2"
   },
   "cmdline": "llama-server -m Qwen3.8-27B-UD-Q6_K.gguf --device Vulkan0 --ctx-size 262144 --flash-attn on --cache-type-k q8_0 --cache-type-v q8_0 --parallel N [--kv-unified] [--mmproj ...] --spec-type draft-mtp --spec-draft-n-max 2",
   "backends": {
    "new-p1": {
     "label": "Neu, 1 Slot",
     "device": "Vulkan0",
     "detail": "b11177, --parallel 1, ohne mmproj. Enthaelt auch die Baseline ohne MTP."
    },
    "new-p1-kvu": {
     "label": "Neu, 1 Slot, kv-unified",
     "device": "Vulkan0",
     "detail": "b11177, --parallel 1 --kv-unified."
    },
    "new-p2": {
     "label": "Neu, 2 Slots",
     "device": "Vulkan0",
     "detail": "b11177, --parallel 2 --kv-unified, ohne mmproj."
    },
    "new-p2-preset": {
     "label": "Neu, 2 Slots, mmproj",
     "device": "Vulkan0",
     "detail": "b11177, --parallel 2 --kv-unified --mmproj, entspricht dem Preset seit 2026-09-29."
    },
    "new-p3-nokvu": {
     "label": "Neu, 3 Slots, ohne kv-unified",
     "device": "Vulkan0",
     "detail": "b11177, --parallel 3, ohne --kv-unified, ohne mmproj."
    },
    "new-p3-kvu": {
     "label": "Neu, 3 Slots",
     "device": "Vulkan0",
     "detail": "b11177, --parallel 3 --kv-unified, ohne mmproj."
    },
    "new-p3-preset": {
     "label": "Neu, 3 Slots, mmproj",
     "device": "Vulkan0",
     "detail": "b11177, --parallel 3 --kv-unified --mmproj, entsprach dem Preset vor der Umstellung."
    },
    "old-p1": {
     "label": "Alt, 1 Slot",
     "device": "Vulkan0",
     "detail": "b10909 (Fork), --parallel 1, ohne mmproj."
    },
    "old-p3": {
     "label": "Alt, 3 Slots",
     "device": "Vulkan0",
     "detail": "b10909 (Fork), --parallel 3 --kv-unified, ohne mmproj."
    }
   },
   "configs": {
    "baseline": {
     "label": "ohne MTP",
     "order": 0
    },
    "mtp2": {
     "label": "MTP n-max 2",
     "order": 1
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Median mtp2 in t/s: neu 1 Slot 42,5; neu 2 Slots 31,9 (mit mmproj 27,8); neu 3 Slots 27,9 (ohne kv-unified 30,7, mit mmproj 24,5); alt 1 Slot 46,2; alt 3 Slots 27,6. Baseline ohne MTP neu, 1 Slot: 25,1.",
    "Die Slotzahl ist der Hauptgrund fuer den Einbruch. Schon der zweite Slot kostet rund 25 Prozent (42,5 auf 31,9), der dritte nur noch wenig. Das gilt fuer beide Builds: bei 3 Slots 27,9 neu gegen 27,6 alt.",
    "Ein leerer Slot kostet nur bei Draft-Laengen ueber 1. Die Baseline und mtp n-max 1 waren im Lauf vom 2026-09-14 von der Slotzahl unberuehrt. Die Ursache ist weiterhin nicht belegt; vermutet wird der Pfad, der mehrere Draft-Tokens gleichzeitig verifiziert (SSM-Zustand pro Sequenz beim Hybridmodell), nicht bewiesen.",
    "--kv-unified ist bei einem Slot ohne Wirkung (42,46 gegen 42,51 t/s). Bei drei Slots kostet es rund 9 Prozent (30,7 ohne, 27,9 mit). Ohne kv-unified halbiert llama-server allerdings den Kontext pro Slot, sobald --parallel explizit gesetzt ist, der Gewinn ist also nicht ohne Nachteil zu haben.",
    "Der mmproj kostet zusaetzlich rund 12 Prozent bei 3 Slots (27,9 auf 24,5) und rund 13 Prozent bei 2 Slots (31,9 auf 27,8). Die Bereiche der Einzelmessungen ueberlappen nicht. Warum, ist nicht untersucht.",
    "Der Buildwechsel kostet bei einem Slot rund 8 Prozent (46,2 auf 42,5), bei drei Slots nichts. Die Akzeptanz liegt neu bei 0,60 gegen 0,69 alt, der Unterschied im Durchsatz kommt also aus schlechteren Drafts, nicht aus einem langsameren Vorwaertslauf.",
    "Das Preset vor der Umstellung (3 Slots, kv-unified, mmproj) lief mit 24,5 t/s auf dem Niveau der Baseline ohne MTP (25,1). Der MTP-Gewinn war praktisch weg. Mit 2 Slots und mmproj sind es 27,8 t/s, mit einem Slot ohne mmproj 42,5 t/s.",
    "Grenzen der Reihe: je Konfiguration nur ein Lauf, Prompts mit 92 Tokens, der Kontext war nicht gefuellt. Aussagen zu tiefem Kontext, etwa 200k Tokens, sind daraus nicht ableitbar. Die Beschriftung 'alt' bezieht sich auf den Fork b10909 mit eingebettetem Head, die Zahlen vom 2026-09-14 mit externem -md-Head (46,23 bei 1 Slot, 32,30 bei 3 Slots) sind damit nicht direkt vergleichbar.",
    "mtp-bench.sh in diesem Ordner ist gegenueber dem Skript vom 2026-09-14 angepasst: kein -md, dafuer die Umgebungsvariablen KVU (yes, no, auto) und MMPROJ. Die Matrix laeuft ueber serie.sh und serie2.sh."
   ],
   "results": {
    "new-p1": {
     "baseline": {
      "vram_gib": 28.36,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 25.14,
        "median": 25.15,
        "max": 25.17,
        "mean": 25.15,
        "spread_pct": 0.1,
        "values": [
         25.17,
         25.17,
         25.14,
         25.14
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 280.5,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 25.1,
        "median": 25.12,
        "max": 25.13,
        "mean": 25.12,
        "spread_pct": 0.1,
        "values": [
         25.11,
         25.13,
         25.12,
         25.1
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 281.2,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 25.09,
        "median": 25.09,
        "max": 25.1,
        "mean": 25.09,
        "spread_pct": 0.1,
        "values": [
         25.09,
         25.09,
         25.09,
         25.1
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 352.2,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 25.09,
       "median": 25.12,
       "max": 25.17,
       "mean": 25.12,
       "spread_pct": 0.3,
       "values": [
        25.17,
        25.17,
        25.14,
        25.14,
        25.11,
        25.13,
        25.12,
        25.1,
        25.09,
        25.09,
        25.09,
        25.1
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp2": {
      "vram_gib": 30.3,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 41.35,
        "median": 41.38,
        "max": 41.48,
        "mean": 41.4,
        "spread_pct": 0.3,
        "values": [
         41.35,
         41.35,
         41.48,
         41.4
        ],
        "acceptance": 57.4,
        "mean_len": 2.13,
        "pred_n": 256,
        "prompt_tps": 264.5,
        "speedup": 1.645
       },
       "prosa": {
        "n": 4,
        "min": 42.38,
        "median": 42.51,
        "max": 42.55,
        "mean": 42.49,
        "spread_pct": 0.4,
        "values": [
         42.52,
         42.55,
         42.49,
         42.38
        ],
        "acceptance": 60.2,
        "mean_len": 2.19,
        "pred_n": 256,
        "prompt_tps": 267.0,
        "speedup": 1.692
       },
       "reasoning": {
        "n": 4,
        "min": 49.02,
        "median": 49.06,
        "max": 49.09,
        "mean": 49.06,
        "spread_pct": 0.2,
        "values": [
         49.02,
         49.08,
         49.03,
         49.09
        ],
        "acceptance": 77.5,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 336.3,
        "speedup": 1.955
       }
      },
      "overall": {
       "n": 12,
       "min": 41.35,
       "median": 42.51,
       "max": 49.09,
       "mean": 44.31,
       "spread_pct": 18.2,
       "values": [
        41.35,
        41.35,
        41.48,
        41.4,
        42.52,
        42.55,
        42.49,
        42.38,
        49.02,
        49.08,
        49.03,
        49.09
       ],
       "acceptance": 64.4,
       "mean_len": 2.27
      },
      "speedup": 1.692
     }
    },
    "new-p1-kvu": {
     "mtp2": {
      "vram_gib": 30.3,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 41.5,
        "median": 41.52,
        "max": 41.58,
        "mean": 41.53,
        "spread_pct": 0.2,
        "values": [
         41.51,
         41.52,
         41.58,
         41.5
        ],
        "acceptance": 57.4,
        "mean_len": 2.13,
        "pred_n": 256,
        "prompt_tps": 265.5,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 42.45,
        "median": 42.46,
        "max": 42.55,
        "mean": 42.48,
        "spread_pct": 0.2,
        "values": [
         42.55,
         42.45,
         42.46,
         42.47
        ],
        "acceptance": 60.2,
        "mean_len": 2.19,
        "pred_n": 256,
        "prompt_tps": 264.6,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 49.04,
        "median": 49.13,
        "max": 49.17,
        "mean": 49.11,
        "spread_pct": 0.3,
        "values": [
         49.16,
         49.04,
         49.17,
         49.09
        ],
        "acceptance": 77.5,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 332.6,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 41.5,
       "median": 42.46,
       "max": 49.17,
       "mean": 44.37,
       "spread_pct": 18.1,
       "values": [
        41.51,
        41.52,
        41.58,
        41.5,
        42.55,
        42.45,
        42.46,
        42.47,
        49.16,
        49.04,
        49.17,
        49.09
       ],
       "acceptance": 64.4,
       "mean_len": 2.27
      },
      "speedup": null
     }
    },
    "new-p2": {
     "mtp2": {
      "vram_gib": 29.85,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 30.82,
        "median": 30.85,
        "max": 30.94,
        "mean": 30.86,
        "spread_pct": 0.4,
        "values": [
         30.84,
         30.86,
         30.94,
         30.82
        ],
        "acceptance": 58.3,
        "mean_len": 2.15,
        "pred_n": 256,
        "prompt_tps": 171.3,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 31.91,
        "median": 31.93,
        "max": 31.97,
        "mean": 31.93,
        "spread_pct": 0.2,
        "values": [
         31.92,
         31.97,
         31.91,
         31.94
        ],
        "acceptance": 62.1,
        "mean_len": 2.23,
        "pred_n": 256,
        "prompt_tps": 178.1,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 36.38,
        "median": 36.4,
        "max": 36.42,
        "mean": 36.4,
        "spread_pct": 0.1,
        "values": [
         36.4,
         36.42,
         36.4,
         36.38
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 225.8,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 30.82,
       "median": 31.93,
       "max": 36.42,
       "mean": 33.07,
       "spread_pct": 17.5,
       "values": [
        30.84,
        30.86,
        30.94,
        30.82,
        31.92,
        31.97,
        31.91,
        31.94,
        36.4,
        36.42,
        36.4,
        36.38
       ],
       "acceptance": 65.5,
       "mean_len": 2.29
      },
      "speedup": null
     }
    },
    "new-p2-preset": {
     "mtp2": {
      "vram_gib": 29.77,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 27.71,
        "median": 27.79,
        "max": 27.84,
        "mean": 27.78,
        "spread_pct": 0.5,
        "values": [
         27.71,
         27.84,
         27.77,
         27.81
        ],
        "acceptance": 64.7,
        "mean_len": 2.27,
        "pred_n": 256,
        "prompt_tps": 150.8,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 27.25,
        "median": 27.29,
        "max": 27.39,
        "mean": 27.3,
        "spread_pct": 0.5,
        "values": [
         27.39,
         27.29,
         27.29,
         27.25
        ],
        "acceptance": 62.4,
        "mean_len": 2.23,
        "pred_n": 256,
        "prompt_tps": 150.5,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 30.66,
        "median": 30.7,
        "max": 30.73,
        "mean": 30.7,
        "spread_pct": 0.2,
        "values": [
         30.73,
         30.7,
         30.66,
         30.7
        ],
        "acceptance": 76.6,
        "mean_len": 2.51,
        "pred_n": 256,
        "prompt_tps": 195.1,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 27.25,
       "median": 27.79,
       "max": 30.73,
       "mean": 28.59,
       "spread_pct": 12.5,
       "values": [
        27.71,
        27.84,
        27.77,
        27.81,
        27.39,
        27.29,
        27.29,
        27.25,
        30.73,
        30.7,
        30.66,
        30.7
       ],
       "acceptance": 67.6,
       "mean_len": 2.33
      },
      "speedup": null
     }
    },
    "new-p3-kvu": {
     "mtp2": {
      "vram_gib": 29.34,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 27.85,
        "median": 27.9,
        "max": 27.99,
        "mean": 27.91,
        "spread_pct": 0.5,
        "values": [
         27.85,
         27.87,
         27.93,
         27.99
        ],
        "acceptance": 64.7,
        "mean_len": 2.27,
        "pred_n": 256,
        "prompt_tps": 152.5,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 27.36,
        "median": 27.38,
        "max": 27.56,
        "mean": 27.42,
        "spread_pct": 0.7,
        "values": [
         27.56,
         27.36,
         27.4,
         27.36
        ],
        "acceptance": 62.4,
        "mean_len": 2.23,
        "pred_n": 256,
        "prompt_tps": 155.4,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 30.72,
        "median": 30.79,
        "max": 30.82,
        "mean": 30.78,
        "spread_pct": 0.3,
        "values": [
         30.77,
         30.82,
         30.72,
         30.82
        ],
        "acceptance": 76.6,
        "mean_len": 2.51,
        "pred_n": 256,
        "prompt_tps": 197.1,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 27.36,
       "median": 27.9,
       "max": 30.82,
       "mean": 28.7,
       "spread_pct": 12.4,
       "values": [
        27.85,
        27.87,
        27.93,
        27.99,
        27.56,
        27.36,
        27.4,
        27.36,
        30.77,
        30.82,
        30.72,
        30.82
       ],
       "acceptance": 67.6,
       "mean_len": 2.33
      },
      "speedup": null
     }
    },
    "new-p3-nokvu": {
     "mtp2": {
      "vram_gib": 29.33,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 28.3,
        "median": 28.32,
        "max": 28.35,
        "mean": 28.32,
        "spread_pct": 0.2,
        "values": [
         28.35,
         28.33,
         28.32,
         28.3
        ],
        "acceptance": 59.7,
        "mean_len": 2.17,
        "pred_n": 256,
        "prompt_tps": 163.7,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 30.55,
        "median": 30.65,
        "max": 30.71,
        "mean": 30.64,
        "spread_pct": 0.5,
        "values": [
         30.55,
         30.71,
         30.61,
         30.69
        ],
        "acceptance": 68.1,
        "mean_len": 2.35,
        "pred_n": 256,
        "prompt_tps": 162.7,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 33.07,
        "median": 33.09,
        "max": 33.11,
        "mean": 33.09,
        "spread_pct": 0.1,
        "values": [
         33.07,
         33.11,
         33.08,
         33.1
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 206.4,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 28.3,
       "median": 30.65,
       "max": 33.11,
       "mean": 30.68,
       "spread_pct": 15.7,
       "values": [
        28.35,
        28.33,
        28.32,
        28.3,
        30.55,
        30.71,
        30.61,
        30.69,
        33.07,
        33.11,
        33.08,
        33.1
       ],
       "acceptance": 68.1,
       "mean_len": 2.34
      },
      "speedup": null
     }
    },
    "new-p3-preset": {
     "mtp2": {
      "vram_gib": 29.12,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 23.11,
        "median": 23.16,
        "max": 23.36,
        "mean": 23.2,
        "spread_pct": 1.1,
        "values": [
         23.36,
         23.12,
         23.19,
         23.11
        ],
        "acceptance": 63.4,
        "mean_len": 2.25,
        "pred_n": 256,
        "prompt_tps": 140.3,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 24.44,
        "median": 24.47,
        "max": 24.52,
        "mean": 24.48,
        "spread_pct": 0.3,
        "values": [
         24.47,
         24.44,
         24.52,
         24.47
        ],
        "acceptance": 69.2,
        "mean_len": 2.37,
        "pred_n": 256,
        "prompt_tps": 141.4,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 26.08,
        "median": 26.2,
        "max": 26.26,
        "mean": 26.19,
        "spread_pct": 0.7,
        "values": [
         26.19,
         26.26,
         26.22,
         26.08
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 181.5,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 23.11,
       "median": 24.47,
       "max": 26.26,
       "mean": 24.62,
       "spread_pct": 12.8,
       "values": [
        23.36,
        23.12,
        23.19,
        23.11,
        24.47,
        24.44,
        24.52,
        24.47,
        26.19,
        26.26,
        26.22,
        26.08
       ],
       "acceptance": 69.8,
       "mean_len": 2.38
      },
      "speedup": null
     }
    },
    "old-p1": {
     "mtp2": {
      "vram_gib": 30.3,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 41.47,
        "median": 41.55,
        "max": 41.6,
        "mean": 41.54,
        "spread_pct": 0.3,
        "values": [
         41.47,
         41.52,
         41.6,
         41.58
        ],
        "acceptance": 57.4,
        "mean_len": 2.13,
        "pred_n": 256,
        "prompt_tps": 251.3,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 46.18,
        "median": 46.21,
        "max": 46.25,
        "mean": 46.21,
        "spread_pct": 0.1,
        "values": [
         46.18,
         46.25,
         46.19,
         46.23
        ],
        "acceptance": 69.2,
        "mean_len": 2.37,
        "pred_n": 256,
        "prompt_tps": 254.9,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 48.77,
        "median": 48.8,
        "max": 48.81,
        "mean": 48.8,
        "spread_pct": 0.1,
        "values": [
         48.8,
         48.77,
         48.81,
         48.8
        ],
        "acceptance": 76.6,
        "mean_len": 2.51,
        "pred_n": 256,
        "prompt_tps": 333.5,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 41.47,
       "median": 46.21,
       "max": 48.81,
       "mean": 45.52,
       "spread_pct": 15.9,
       "values": [
        41.47,
        41.52,
        41.6,
        41.58,
        46.18,
        46.25,
        46.19,
        46.23,
        48.8,
        48.77,
        48.81,
        48.8
       ],
       "acceptance": 67.2,
       "mean_len": 2.33
      },
      "speedup": null
     }
    },
    "old-p3": {
     "mtp2": {
      "vram_gib": 29.34,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 27.34,
        "median": 27.39,
        "max": 27.46,
        "mean": 27.4,
        "spread_pct": 0.4,
        "values": [
         27.39,
         27.46,
         27.39,
         27.34
        ],
        "acceptance": 62.1,
        "mean_len": 2.23,
        "pred_n": 256,
        "prompt_tps": 146.3,
        "speedup": null
       },
       "prosa": {
        "n": 4,
        "min": 27.56,
        "median": 27.62,
        "max": 27.76,
        "mean": 27.64,
        "spread_pct": 0.7,
        "values": [
         27.76,
         27.56,
         27.66,
         27.57
        ],
        "acceptance": 63.1,
        "mean_len": 2.25,
        "pred_n": 256,
        "prompt_tps": 148.7,
        "speedup": null
       },
       "reasoning": {
        "n": 4,
        "min": 30.79,
        "median": 30.86,
        "max": 30.9,
        "mean": 30.85,
        "spread_pct": 0.3,
        "values": [
         30.79,
         30.83,
         30.88,
         30.9
        ],
        "acceptance": 76.6,
        "mean_len": 2.51,
        "pred_n": 256,
        "prompt_tps": 195.5,
        "speedup": null
       }
      },
      "overall": {
       "n": 12,
       "min": 27.34,
       "median": 27.62,
       "max": 30.9,
       "mean": 28.63,
       "spread_pct": 12.9,
       "values": [
        27.39,
        27.46,
        27.39,
        27.34,
        27.76,
        27.56,
        27.66,
        27.57,
        30.79,
        30.83,
        30.88,
        30.9
       ],
       "acceptance": 66.9,
       "mean_len": 2.32
      },
      "speedup": null
     }
    }
   }
  },
  {
   "id": "2026-09-14-qwen38-27b-mtp",
   "title": "MTP-Speculative-Decoding, Qwen3.8-27B (dicht, qwen35)",
   "date": "2026-09-14",
   "timestamp": "2026-09-14T09:50+02:00",
   "question": "Bringt der MTP-Draft-Head auch beim dichten Qwen3.8-27B Durchsatz, welches --spec-draft-n-max ist optimal, und wie viel davon kostet jeder zusaetzliche Server-Slot?",
   "machine": {
    "GPU": "AMD Radeon AI PRO R9700, gfx1201, 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "61 GiB",
    "OS": "Ubuntu 26.04, Kernel 7.0"
   },
   "model": {
    "Modell": "Qwen3.8-27B-UD-Q6_K (20,5 GiB, Architektur qwen35, dicht)",
    "Draft-Head": "mtp-Qwen3.8-27B-shared-Q6_K.gguf (345 MiB, selbst extrahiert)",
    "Herkunft des Heads": "selbst geschnitten aus blk.64, siehe tools/extract-mtp.py. Nachtrag 2026-09-14: unnoetig, das Modell traegt den Layer und llama.cpp laedt ihn seit b10440 selbst, siehe die letzte Anmerkung.",
    "Build": "Unsloth-Fork, ~/llmstore/software/llama.cpp/vulkan-mtp/"
   },
   "method": {
    "Kontext": "262144, cache-type-k/v q8_0, flash-attn on",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen je Konfiguration, 256 Tokens, ein Warmlauf vorab",
    "Kennzahl": "Median der Einzelwerte"
   },
   "cmdline": "llama-server -m Qwen3.8-27B-UD-Q6_K.gguf --device Vulkan0 --ctx-size 262144 --flash-attn on --cache-type-k q8_0 --cache-type-v q8_0 --parallel N [--kv-unified] [-md MTP/mtp-Qwen3.8-27B-shared-Q6_K.gguf --spec-type draft-mtp --spec-draft-n-max N]",
   "backends": {
    "vulkan": {
     "label": "Vulkan, 1 Slot",
     "device": "Vulkan0",
     "detail": "--parallel 1. Vergleichbar mit der Flash-Next-Reihe vom 2026-09-13."
    },
    "vulkan-p2": {
     "label": "Vulkan, 2 Slots",
     "device": "Vulkan0",
     "detail": "--parallel 2 --kv-unified. Mittelweg zwischen einem Slot (voller MTP-Gewinn) und drei Slots (mehr Nebenlaeufigkeit)."
    },
    "vulkan-p3": {
     "label": "Vulkan, 3 Slots",
     "device": "Vulkan0",
     "detail": "--parallel 3 --kv-unified, also die Konfiguration des Katalogpresets qwen3.8-27b-code. Anfragen laufen trotzdem einzeln; gemessen wird, ob die blosse Existenz von drei Slots den MTP-Gewinn kostet."
    }
   },
   "configs": {
    "baseline": {
     "label": "ohne MTP",
     "order": 0
    },
    "mtp1": {
     "label": "MTP n-max 1",
     "order": 1
    },
    "mtp2": {
     "label": "MTP n-max 2",
     "order": 2
    },
    "mtp3": {
     "label": "MTP n-max 3",
     "order": 3
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "MTP wirkt beim dichten 27B deutlich staerker als beim MoE Flash-Next: 1,89x gegen 1,48x. Plausibel, weil bei einem dichten Modell jeder verworfene Token einen vollen Vorwaertslauf ueber 20,5 GiB kostet, der Draft-Head aber nur 345 MiB gross ist.",
    "Bei einem Slot ist n-max 2 das Optimum (1,89x). n-max 3 bringt nichts mehr (1,87x) und kostet Akzeptanz: 0,569 gegen 0,672. n-max 1 liegt bei 1,53x, hat aber mit 0,819 die hoechste Akzeptanz.",
    "Zwei Slots kosten so gut wie nichts: mtp2 faellt von 46,23 auf 45,78 t/s, also rund ein Prozent, bei doppelter Nebenlaeufigkeit. Das ist der Betriebspunkt mit dem besten Verhaeltnis.",
    "Drei Slots brechen mtp2 auf 32,30 t/s ein (1,28x). Nachgemessen in einem zweiten Lauf: 31,51 t/s bei identischer Akzeptanz 0,651, der Einbruch ist also reproduzierbar und kein Ausreisser.",
    "Der Einbruch liegt nicht an der Draft-Qualitaet: die Akzeptanz bleibt ueber alle Slotzahlen fast konstant (0,672 bei einem, 0,651 bei drei Slots). Es ist die Verifikation, die langsamer wird. Die Ursache ist aus den Logs dieser Reihe nicht zu belegen.",
    "n-max 1 ist von der Slotzahl voellig unberuehrt: 1,53x bei einem, zwei und drei Slots, Akzeptanz jedes Mal exakt 0,819. Die Slotzahl trifft MTP also nicht pauschal, sondern nur groessere Draft-Laengen.",
    "Die Baseline ist von der Slotzahl ebenfalls unberuehrt (24,47 / 25,20 / 25,18 t/s). Wer kein MTP faehrt, zahlt fuer zusaetzliche Slots nichts.",
    "Fuer qwen35 gibt es keinen veroeffentlichten Draft-Head. Unsloth liefert nur fuer qwen4exp (Flash-Next) einen und schreibt ausdruecklich 'for Qwen3.8-Flash-Next only'. Der hier benutzte Head ist mit tools/extract-mtp.py aus blk.64 des Modells selbst geschnitten, tensorweise byte-identisch zum Original.",
    "Das Modell als eigenen Draft zu uebergeben (-md auf dieselbe Datei) funktioniert, ist aber die falsche Loesung: 11,36 statt 25,12 t/s bei ctx 8192, also 0,45x, und +10 GiB VRAM. llama.cpp laedt dann ein zweites vollstaendiges Modell statt nur des nextn-Layers.",
    "VRAM wird eng: Baseline 28,4 bis 28,7 GiB, mit MTP 30,6 bis 31,2 GiB von 31,86 GiB. Dazu rechnet --fit den Draft-Head bekanntermassen nicht ein ('failed to measure the memory of the extra model, fitting without it'). Auf dieser Karte ging es gut; eine Marge per --fit-target ist ratsam, wie in der ROCm-Reihe vom 2026-09-13.",
    "Die Streuung ist bei MTP deutlich groesser als ohne (mtp3: 41,26 bis 52,11 t/s gegen baseline 24,34 bis 24,69), weil die Akzeptanzrate am Prompt haengt. Nach Prompt-Typ bei mtp2 und einem Slot: Reasoning 2,00x, Prosa 1,89x, Code 1,69x. Ausgerechnet Code profitiert am wenigsten.",
    "Nachtrag vom 2026-09-14, nach dieser Reihe gemessen: der separat geschnittene Head war gar nicht noetig. Seit b10440 (PR 22673) laedt --spec-type draft-mtp den blk.64.nextn-Layer aus dem Hauptmodell selbst. Ohne -md gestartet erreicht Qwen3.8-27B-UD-Q6_K bei ctx 8192 eine Akzeptanz von 0,803 und 50,2 t/s, ohne unused-tensor-Warnung; die abliterierte Schwester RVN-Q6_K kommt auf 0,838 und 51,2 t/s. Die Zahlen dieser Reihe bleiben gueltig, der Head ist tensorweise derselbe, nur der Umweg ueber die eigene Datei ist verzichtbar. Wer ihn weglaesst, spart 345 MiB VRAM und die Luecke, die --fit beim Extramodell laesst. Was das nicht aufhebt: Modelle ohne den Layer, etwa Qwen3.8-Flash-Next, brauchen den separaten Head weiterhin."
   ],
   "results": {
    "vulkan": {
     "baseline": {
      "vram_gib": 28.43,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 24.47,
        "median": 24.55,
        "max": 24.69,
        "mean": 24.56,
        "spread_pct": 0.9,
        "values": [
         24.69,
         24.59,
         24.47,
         24.51
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 265.8,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 24.34,
        "median": 24.44,
        "max": 24.69,
        "mean": 24.48,
        "spread_pct": 1.4,
        "values": [
         24.42,
         24.34,
         24.47,
         24.69
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 269.3,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 24.34,
        "median": 24.43,
        "max": 24.62,
        "mean": 24.45,
        "spread_pct": 1.1,
        "values": [
         24.62,
         24.34,
         24.46,
         24.4
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 353.2,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 24.34,
       "median": 24.47,
       "max": 24.69,
       "mean": 24.5,
       "spread_pct": 1.4,
       "values": [
        24.69,
        24.59,
        24.47,
        24.51,
        24.42,
        24.34,
        24.47,
        24.69,
        24.62,
        24.34,
        24.46,
        24.4
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp1": {
      "vram_gib": 30.56,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 37.02,
        "median": 37.18,
        "max": 37.31,
        "mean": 37.17,
        "spread_pct": 0.8,
        "values": [
         37.02,
         37.18,
         37.18,
         37.31
        ],
        "acceptance": 78.3,
        "mean_len": 1.78,
        "pred_n": 256,
        "prompt_tps": 224.6,
        "speedup": 1.514
       },
       "prosa": {
        "n": 4,
        "min": 37.41,
        "median": 37.46,
        "max": 37.95,
        "mean": 37.57,
        "spread_pct": 1.4,
        "values": [
         37.41,
         37.41,
         37.51,
         37.95
        ],
        "acceptance": 80.1,
        "mean_len": 1.79,
        "pred_n": 256,
        "prompt_tps": 257.3,
        "speedup": 1.533
       },
       "reasoning": {
        "n": 4,
        "min": 39.29,
        "median": 39.86,
        "max": 40.2,
        "mean": 39.8,
        "spread_pct": 2.3,
        "values": [
         39.29,
         39.54,
         40.18,
         40.2
        ],
        "acceptance": 87.5,
        "mean_len": 1.87,
        "pred_n": 256,
        "prompt_tps": 338.9,
        "speedup": 1.632
       }
      },
      "overall": {
       "n": 12,
       "min": 37.02,
       "median": 37.46,
       "max": 40.2,
       "mean": 38.18,
       "spread_pct": 8.5,
       "values": [
        37.02,
        37.18,
        37.18,
        37.31,
        37.41,
        37.41,
        37.51,
        37.95,
        39.29,
        39.54,
        40.18,
        40.2
       ],
       "acceptance": 81.9,
       "mean_len": 1.81
      },
      "speedup": 1.531
     },
     "mtp2": {
      "vram_gib": 30.7,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 39.76,
        "median": 41.44,
        "max": 41.55,
        "mean": 41.05,
        "spread_pct": 4.3,
        "values": [
         39.76,
         41.46,
         41.55,
         41.43
        ],
        "acceptance": 57.4,
        "mean_len": 2.13,
        "pred_n": 256,
        "prompt_tps": 252.1,
        "speedup": 1.688
       },
       "prosa": {
        "n": 4,
        "min": 46.07,
        "median": 46.23,
        "max": 46.28,
        "mean": 46.2,
        "spread_pct": 0.5,
        "values": [
         46.07,
         46.22,
         46.28,
         46.24
        ],
        "acceptance": 69.2,
        "mean_len": 2.37,
        "pred_n": 256,
        "prompt_tps": 261.8,
        "speedup": 1.892
       },
       "reasoning": {
        "n": 4,
        "min": 48.62,
        "median": 48.75,
        "max": 48.82,
        "mean": 48.74,
        "spread_pct": 0.4,
        "values": [
         48.82,
         48.76,
         48.62,
         48.74
        ],
        "acceptance": 76.6,
        "mean_len": 2.51,
        "pred_n": 256,
        "prompt_tps": 342.2,
        "speedup": 1.995
       }
      },
      "overall": {
       "n": 12,
       "min": 39.76,
       "median": 46.23,
       "max": 48.82,
       "mean": 45.33,
       "spread_pct": 19.6,
       "values": [
        39.76,
        41.46,
        41.55,
        41.43,
        46.07,
        46.22,
        46.28,
        46.24,
        48.82,
        48.76,
        48.62,
        48.74
       ],
       "acceptance": 67.2,
       "mean_len": 2.33
      },
      "speedup": 1.889
     },
     "mtp3": {
      "vram_gib": 30.85,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 41.26,
        "median": 42.22,
        "max": 42.29,
        "mean": 42.0,
        "spread_pct": 2.4,
        "values": [
         41.26,
         42.21,
         42.24,
         42.29
        ],
        "acceptance": 48.9,
        "mean_len": 2.44,
        "pred_n": 256,
        "prompt_tps": 256.4,
        "speedup": 1.72
       },
       "prosa": {
        "n": 4,
        "min": 45.77,
        "median": 45.8,
        "max": 45.81,
        "mean": 45.8,
        "spread_pct": 0.1,
        "values": [
         45.81,
         45.77,
         45.81,
         45.79
        ],
        "acceptance": 55.6,
        "mean_len": 2.64,
        "pred_n": 256,
        "prompt_tps": 258.6,
        "speedup": 1.874
       },
       "reasoning": {
        "n": 4,
        "min": 51.97,
        "median": 52.05,
        "max": 52.11,
        "mean": 52.04,
        "spread_pct": 0.3,
        "values": [
         52.07,
         52.02,
         52.11,
         51.97
        ],
        "acceptance": 68.4,
        "mean_len": 3.01,
        "pred_n": 256,
        "prompt_tps": 339.7,
        "speedup": 2.131
       }
      },
      "overall": {
       "n": 12,
       "min": 41.26,
       "median": 45.8,
       "max": 52.11,
       "mean": 46.61,
       "spread_pct": 23.7,
       "values": [
        41.26,
        42.21,
        42.24,
        42.29,
        45.81,
        45.77,
        45.81,
        45.79,
        52.07,
        52.02,
        52.11,
        51.97
       ],
       "acceptance": 56.9,
       "mean_len": 2.68
      },
      "speedup": 1.872
     }
    },
    "vulkan-p2": {
     "baseline": {
      "vram_gib": 28.51,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 25.07,
        "median": 25.24,
        "max": 25.26,
        "mean": 25.21,
        "spread_pct": 0.8,
        "values": [
         25.07,
         25.26,
         25.26,
         25.23
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 276.4,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 25.19,
        "median": 25.2,
        "max": 25.21,
        "mean": 25.2,
        "spread_pct": 0.1,
        "values": [
         25.21,
         25.2,
         25.2,
         25.19
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 275.4,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 25.16,
        "median": 25.18,
        "max": 25.19,
        "mean": 25.18,
        "spread_pct": 0.1,
        "values": [
         25.19,
         25.18,
         25.16,
         25.18
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 358.3,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 25.07,
       "median": 25.2,
       "max": 25.26,
       "mean": 25.2,
       "spread_pct": 0.8,
       "values": [
        25.07,
        25.26,
        25.26,
        25.23,
        25.21,
        25.2,
        25.2,
        25.19,
        25.19,
        25.18,
        25.16,
        25.18
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp1": {
      "vram_gib": 30.77,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 38.2,
        "median": 38.28,
        "max": 38.3,
        "mean": 38.27,
        "spread_pct": 0.3,
        "values": [
         38.2,
         38.3,
         38.28,
         38.28
        ],
        "acceptance": 78.3,
        "mean_len": 1.78,
        "pred_n": 256,
        "prompt_tps": 258.6,
        "speedup": 1.517
       },
       "prosa": {
        "n": 4,
        "min": 38.46,
        "median": 38.49,
        "max": 38.53,
        "mean": 38.49,
        "spread_pct": 0.2,
        "values": [
         38.51,
         38.46,
         38.46,
         38.53
        ],
        "acceptance": 80.1,
        "mean_len": 1.79,
        "pred_n": 256,
        "prompt_tps": 261.1,
        "speedup": 1.527
       },
       "reasoning": {
        "n": 4,
        "min": 40.09,
        "median": 40.14,
        "max": 40.16,
        "mean": 40.13,
        "spread_pct": 0.2,
        "values": [
         40.14,
         40.09,
         40.14,
         40.16
        ],
        "acceptance": 87.5,
        "mean_len": 1.87,
        "pred_n": 256,
        "prompt_tps": 342.4,
        "speedup": 1.594
       }
      },
      "overall": {
       "n": 12,
       "min": 38.2,
       "median": 38.49,
       "max": 40.16,
       "mean": 38.96,
       "spread_pct": 5.1,
       "values": [
        38.2,
        38.3,
        38.28,
        38.28,
        38.51,
        38.46,
        38.46,
        38.53,
        40.14,
        40.09,
        40.14,
        40.16
       ],
       "acceptance": 81.9,
       "mean_len": 1.81
      },
      "speedup": 1.527
     },
     "mtp2": {
      "vram_gib": 31.07,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 39.52,
        "median": 41.13,
        "max": 41.38,
        "mean": 40.79,
        "spread_pct": 4.5,
        "values": [
         40.91,
         41.35,
         41.38,
         39.52
        ],
        "acceptance": 57.4,
        "mean_len": 2.13,
        "pred_n": 256,
        "prompt_tps": 230.8,
        "speedup": 1.63
       },
       "prosa": {
        "n": 4,
        "min": 45.46,
        "median": 45.78,
        "max": 45.88,
        "mean": 45.72,
        "spread_pct": 0.9,
        "values": [
         45.46,
         45.78,
         45.88,
         45.77
        ],
        "acceptance": 69.2,
        "mean_len": 2.37,
        "pred_n": 256,
        "prompt_tps": 259.3,
        "speedup": 1.817
       },
       "reasoning": {
        "n": 4,
        "min": 48.29,
        "median": 48.35,
        "max": 48.45,
        "mean": 48.36,
        "spread_pct": 0.3,
        "values": [
         48.31,
         48.39,
         48.45,
         48.29
        ],
        "acceptance": 76.6,
        "mean_len": 2.51,
        "pred_n": 256,
        "prompt_tps": 341.2,
        "speedup": 1.92
       }
      },
      "overall": {
       "n": 12,
       "min": 39.52,
       "median": 45.78,
       "max": 48.45,
       "mean": 44.96,
       "spread_pct": 19.5,
       "values": [
        40.91,
        41.35,
        41.38,
        39.52,
        45.46,
        45.78,
        45.88,
        45.77,
        48.31,
        48.39,
        48.45,
        48.29
       ],
       "acceptance": 67.2,
       "mean_len": 2.33
      },
      "speedup": 1.817
     }
    },
    "vulkan-p3": {
     "baseline": {
      "vram_gib": 28.71,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 25.13,
        "median": 25.19,
        "max": 25.21,
        "mean": 25.18,
        "spread_pct": 0.3,
        "values": [
         25.13,
         25.21,
         25.2,
         25.18
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 272.4,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 25.17,
        "median": 25.18,
        "max": 25.18,
        "mean": 25.18,
        "spread_pct": 0.0,
        "values": [
         25.18,
         25.17,
         25.18,
         25.18
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 274.5,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 25.15,
        "median": 25.17,
        "max": 25.19,
        "mean": 25.17,
        "spread_pct": 0.1,
        "values": [
         25.17,
         25.15,
         25.17,
         25.19
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 358.8,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 25.13,
       "median": 25.18,
       "max": 25.21,
       "mean": 25.18,
       "spread_pct": 0.3,
       "values": [
        25.13,
        25.21,
        25.2,
        25.18,
        25.18,
        25.17,
        25.18,
        25.18,
        25.17,
        25.15,
        25.17,
        25.19
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp1": {
      "vram_gib": 31.15,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 37.95,
        "median": 38.13,
        "max": 38.3,
        "mean": 38.13,
        "spread_pct": 0.9,
        "values": [
         37.95,
         38.11,
         38.14,
         38.3
        ],
        "acceptance": 78.3,
        "mean_len": 1.78,
        "pred_n": 256,
        "prompt_tps": 259.6,
        "speedup": 1.514
       },
       "prosa": {
        "n": 4,
        "min": 38.5,
        "median": 38.51,
        "max": 38.53,
        "mean": 38.51,
        "spread_pct": 0.1,
        "values": [
         38.53,
         38.52,
         38.5,
         38.5
        ],
        "acceptance": 80.1,
        "mean_len": 1.79,
        "pred_n": 256,
        "prompt_tps": 260.4,
        "speedup": 1.529
       },
       "reasoning": {
        "n": 4,
        "min": 40.12,
        "median": 40.16,
        "max": 40.16,
        "mean": 40.15,
        "spread_pct": 0.1,
        "values": [
         40.16,
         40.12,
         40.16,
         40.16
        ],
        "acceptance": 87.5,
        "mean_len": 1.87,
        "pred_n": 256,
        "prompt_tps": 343.3,
        "speedup": 1.596
       }
      },
      "overall": {
       "n": 12,
       "min": 37.95,
       "median": 38.51,
       "max": 40.16,
       "mean": 38.93,
       "spread_pct": 5.7,
       "values": [
        37.95,
        38.11,
        38.14,
        38.3,
        38.53,
        38.52,
        38.5,
        38.5,
        40.16,
        40.12,
        40.16,
        40.16
       ],
       "acceptance": 81.9,
       "mean_len": 1.81
      },
      "speedup": 1.529
     },
     "mtp2": {
      "vram_gib": 30.99,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 30.21,
        "median": 30.92,
        "max": 31.03,
        "mean": 30.77,
        "spread_pct": 2.7,
        "values": [
         30.21,
         30.89,
         31.03,
         30.96
        ],
        "acceptance": 57.1,
        "mean_len": 2.13,
        "pred_n": 256,
        "prompt_tps": 168.5,
        "speedup": 1.227
       },
       "prosa": {
        "n": 4,
        "min": 32.21,
        "median": 32.3,
        "max": 32.34,
        "mean": 32.29,
        "spread_pct": 0.4,
        "values": [
         32.21,
         32.34,
         32.32,
         32.29
        ],
        "acceptance": 62.1,
        "mean_len": 2.23,
        "pred_n": 256,
        "prompt_tps": 177.6,
        "speedup": 1.283
       },
       "reasoning": {
        "n": 4,
        "min": 36.57,
        "median": 36.78,
        "max": 36.89,
        "mean": 36.76,
        "spread_pct": 0.9,
        "values": [
         36.57,
         36.89,
         36.74,
         36.83
        ],
        "acceptance": 77.9,
        "mean_len": 2.53,
        "pred_n": 256,
        "prompt_tps": 224.3,
        "speedup": 1.461
       }
      },
      "overall": {
       "n": 12,
       "min": 30.21,
       "median": 32.3,
       "max": 36.89,
       "mean": 33.27,
       "spread_pct": 20.7,
       "values": [
        30.21,
        30.89,
        31.03,
        30.96,
        32.21,
        32.34,
        32.32,
        32.29,
        36.57,
        36.89,
        36.74,
        36.83
       ],
       "acceptance": 65.1,
       "mean_len": 2.29
      },
      "speedup": 1.283
     }
    }
   }
  },
  {
   "id": "2026-09-13-qwen38-mtp",
   "title": "MTP-Speculative-Decoding, Qwen3.8-Flash-Next",
   "date": "2026-09-13",
   "timestamp": "2026-09-13T20:19+02:00",
   "question": "Bringt der MTP-Draft-Head auf dieser Maschine Durchsatz, welches --spec-draft-n-max ist optimal, und wie schlaegt sich ROCm gegen Vulkan?",
   "machine": {
    "GPU": "AMD Radeon AI PRO R9700, gfx1201, 31,86 GiB VRAM",
    "CPU": "AMD Ryzen Threadripper PRO 3975WX, 32 Kerne",
    "RAM": "61 GiB, davon rund 58 nutzbar",
    "OS": "Ubuntu 26.04, Kernel 7.0",
    "ROCm": "System 7.2.4 (neuester von AMD angebotener Zweig)"
   },
   "model": {
    "Modell": "Qwen3.8-Flash-Next UD-Q2_K_XL (73,45 GiB, Architektur qwen4exp)",
    "Draft-Head": "mtp-Qwen3.8-Flash-Next-shared-Q8_0.gguf (2,6 GiB)",
    "Build": "Unsloth-Fork b10909-mix-bea84f7, 0.4.0-dev, commit 329b6160f"
   },
   "method": {
    "Kontext": "262144, cache-type-k/v q8_0",
    "Aufteilung": "--fit on, --parallel 1, --load-mode none",
    "Sampling": "greedy (temperature 0, top_k 1, seed 42), cache_prompt false",
    "Messung": "3 Prompt-Typen x 4 Wiederholungen je Konfiguration, 256 Tokens, ein Warmlauf vorab",
    "Kennzahl": "Median der Einzelwerte"
   },
   "cmdline": "llama-server --device $DEVICE --ctx-size 262144 --fit on --cache-type-k q8_0 --cache-type-v q8_0 --load-mode none --parallel 1 -m Qwen3.8-Flash-Next-UD-Q2_K_XL-00001-of-00003.gguf [-md MTP/mtp-...-shared-Q8_0.gguf --spec-type draft-mtp --spec-draft-n-max N]",
   "backends": {
    "vulkan": {
     "label": "Vulkan",
     "device": "Vulkan0",
     "detail": "Fork-Asset linux-x64-vulkan, Backend ~/llmstore/software/llama.cpp/vulkan-mtp/"
    },
    "rocm": {
     "label": "ROCm",
     "device": "ROCm0",
     "detail": "Fork-Asset linux-x64-rocm-gfx120X, mitgelieferte Libs HIP 7.16.26332 / rocBLAS 5.7 / hipBLASLt 1.4, also neuer als System-ROCm 7.2.4. Backend ~/llmstore/software/llama.cpp/rocm-mtp/"
    },
    "rocm-fit": {
     "label": "ROCm + Marge",
     "device": "ROCm0",
     "detail": "Wie ROCm, zusaetzlich --fit-target 3600. Die Marge haelt VRAM frei, damit der Draft-Head ueberhaupt geladen werden kann. Nur so laufen die MTP-Konfigurationen auf ROCm."
    }
   },
   "configs": {
    "baseline": {
     "label": "ohne MTP",
     "order": 0
    },
    "mtp1": {
     "label": "MTP n-max 1",
     "order": 1
    },
    "mtp2": {
     "label": "MTP n-max 2",
     "order": 2
    },
    "mtp3": {
     "label": "MTP n-max 3",
     "order": 3
    }
   },
   "prompts": {
    "code": "Python-Klasse fuer einen LRU-Cache mit Typannotationen und Komplexitaetsanalyse",
    "prosa": "Fliesstext zur Heizkostenabrechnung in einer WEG",
    "reasoning": "Einholvorgang zweier Zuege, Schritt fuer Schritt mit Gegenprobe"
   },
   "notes": [
    "Mainline b10930 kennt das Flag --spec-type draft-mtp generisch, enthaelt aber keinen llama_model_qwen4exp::graph_mtp und ignoriert den Head still. Nur der Unsloth-Fork hat die vtable.",
    "Der shared Draft-Head wirft beim Laden zwingend 'error loading model: ... draft head without its own token_embd.weight'. Das ist erwartet und harmlos, er bezieht Token-Embedding und Output-Projektion aus dem Hauptmodell.",
    "-md muss explizit gesetzt werden, die Auto-Discovery ueberspringt den Unterordner MTP/.",
    "--fit meldet in beiden Backends 'failed to measure the memory of the extra model, fitting without it' und rechnet den Draft-Head nicht ein. Auf Vulkan passte er zufaellig noch in den Rest, auf ROCm nicht: dort scheitern alle MTP-Konfigurationen an cudaMalloc out of memory fuer 2647 MiB. Abhilfe ist --fit-target, das eine Marge pro Geraet freihaelt.",
    "Bei Nebenlaeufigkeit ueber 1 kippt der Gewinn laut Upstream-Diskussion ins Negative (0,81x bis 0,87x). Diese Messung gilt fuer --parallel 1.",
    "Mit --fit-target 3600 laufen die MTP-Konfigurationen auch auf ROCm. Die Marge kostet die Baseline wenig (28,28 statt 30,95 GiB VRAM, rund 3 Prozent Durchsatz), die MTP-Laeufe fuellen sie mit dem Draft-Head wieder auf (31,3 bis 31,6 GiB).",
    "ROCm liegt in dieser Messreihe durchgehend hinter Vulkan, ohne MTP um rund ein Viertel. Auch mit MTP erreicht ROCm nicht die Vulkan-Baseline."
   ],
   "results": {
    "rocm": {
     "baseline": {
      "vram_gib": 30.95,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 15.55,
        "median": 16.62,
        "max": 17.17,
        "mean": 16.49,
        "spread_pct": 9.8,
        "values": [
         16.32,
         17.17,
         16.93,
         15.55
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 120.1,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 15.13,
        "median": 15.47,
        "max": 16.18,
        "mean": 15.56,
        "spread_pct": 6.7,
        "values": [
         15.13,
         16.18,
         15.52,
         15.42
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 118.0,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 15.24,
        "median": 15.51,
        "max": 15.59,
        "mean": 15.46,
        "spread_pct": 2.3,
        "values": [
         15.24,
         15.59,
         15.49,
         15.53
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 140.6,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 15.13,
       "median": 15.54,
       "max": 17.17,
       "mean": 15.84,
       "spread_pct": 13.1,
       "values": [
        16.32,
        17.17,
        16.93,
        15.55,
        15.13,
        16.18,
        15.52,
        15.42,
        15.24,
        15.59,
        15.49,
        15.53
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp1": {
      "vram_gib": null,
      "status": "failed",
      "error": "allocating 2647.04 MiB on device 0: cudaMalloc failed: out of memory"
     },
     "mtp2": {
      "vram_gib": null,
      "status": "failed",
      "error": "allocating 2647.04 MiB on device 0: cudaMalloc failed: out of memory"
     },
     "mtp3": {
      "vram_gib": null,
      "status": "failed",
      "error": "allocating 2647.04 MiB on device 0: cudaMalloc failed: out of memory"
     }
    },
    "rocm-fit": {
     "baseline": {
      "vram_gib": 28.28,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 14.68,
        "median": 14.75,
        "max": 15.0,
        "mean": 14.8,
        "spread_pct": 2.1,
        "values": [
         14.75,
         15.0,
         14.75,
         14.68
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 100.7,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 14.53,
        "median": 15.0,
        "max": 15.56,
        "mean": 15.03,
        "spread_pct": 6.9,
        "values": [
         14.53,
         15.56,
         14.69,
         15.31
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 102.2,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 15.26,
        "median": 15.42,
        "max": 15.59,
        "mean": 15.42,
        "spread_pct": 2.2,
        "values": [
         15.26,
         15.34,
         15.59,
         15.49
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 126.1,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 14.53,
       "median": 15.13,
       "max": 15.59,
       "mean": 15.08,
       "spread_pct": 7.0,
       "values": [
        14.75,
        15.0,
        14.75,
        14.68,
        14.53,
        15.56,
        14.69,
        15.31,
        15.26,
        15.34,
        15.59,
        15.49
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp1": {
      "vram_gib": 31.61,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 17.29,
        "median": 17.98,
        "max": 19.0,
        "mean": 18.06,
        "spread_pct": 9.5,
        "values": [
         17.29,
         19.0,
         18.29,
         17.66
        ],
        "acceptance": 77.9,
        "mean_len": 1.77,
        "pred_n": 256,
        "prompt_tps": 99.6,
        "speedup": 1.219
       },
       "prosa": {
        "n": 4,
        "min": 17.61,
        "median": 19.1,
        "max": 19.94,
        "mean": 18.94,
        "spread_pct": 12.2,
        "values": [
         17.61,
         19.94,
         19.35,
         18.85
        ],
        "acceptance": 76.4,
        "mean_len": 1.75,
        "pred_n": 256,
        "prompt_tps": 98.8,
        "speedup": 1.273
       },
       "reasoning": {
        "n": 4,
        "min": 18.48,
        "median": 19.25,
        "max": 19.65,
        "mean": 19.16,
        "spread_pct": 6.1,
        "values": [
         18.48,
         19.57,
         19.65,
         18.93
        ],
        "acceptance": 84.8,
        "mean_len": 1.84,
        "pred_n": 256,
        "prompt_tps": 120.6,
        "speedup": 1.248
       }
      },
      "overall": {
       "n": 12,
       "min": 17.29,
       "median": 18.89,
       "max": 19.94,
       "mean": 18.72,
       "spread_pct": 14.0,
       "values": [
        17.29,
        19.0,
        18.29,
        17.66,
        17.61,
        19.94,
        19.35,
        18.85,
        18.48,
        19.57,
        19.65,
        18.93
       ],
       "acceptance": 79.6,
       "mean_len": 1.79
      },
      "speedup": 1.249
     },
     "mtp2": {
      "vram_gib": 31.29,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 18.28,
        "median": 18.76,
        "max": 19.67,
        "mean": 18.87,
        "spread_pct": 7.4,
        "values": [
         18.28,
         18.65,
         18.87,
         19.67
        ],
        "acceptance": 71.8,
        "mean_len": 2.42,
        "pred_n": 256,
        "prompt_tps": 105.7,
        "speedup": 1.272
       },
       "prosa": {
        "n": 4,
        "min": 15.28,
        "median": 15.65,
        "max": 17.41,
        "mean": 16.0,
        "spread_pct": 13.6,
        "values": [
         15.28,
         15.56,
         15.73,
         17.41
        ],
        "acceptance": 51.0,
        "mean_len": 2.0,
        "pred_n": 256,
        "prompt_tps": 105.5,
        "speedup": 1.043
       },
       "reasoning": {
        "n": 4,
        "min": 18.72,
        "median": 18.86,
        "max": 20.43,
        "mean": 19.22,
        "spread_pct": 9.1,
        "values": [
         20.43,
         18.72,
         18.85,
         18.88
        ],
        "acceptance": 74.3,
        "mean_len": 2.45,
        "pred_n": 256,
        "prompt_tps": 136.7,
        "speedup": 1.223
       }
      },
      "overall": {
       "n": 12,
       "min": 15.28,
       "median": 18.68,
       "max": 20.43,
       "mean": 18.03,
       "spread_pct": 27.6,
       "values": [
        18.28,
        18.65,
        18.87,
        19.67,
        15.28,
        15.56,
        15.73,
        17.41,
        20.43,
        18.72,
        18.85,
        18.88
       ],
       "acceptance": 64.7,
       "mean_len": 2.27
      },
      "speedup": 1.235
     },
     "mtp3": {
      "vram_gib": 31.4,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 17.68,
        "median": 18.4,
        "max": 19.67,
        "mean": 18.54,
        "spread_pct": 10.8,
        "values": [
         17.68,
         19.67,
         18.25,
         18.55
        ],
        "acceptance": 60.2,
        "mean_len": 2.78,
        "pred_n": 256,
        "prompt_tps": 106.7,
        "speedup": 1.247
       },
       "prosa": {
        "n": 4,
        "min": 13.73,
        "median": 14.23,
        "max": 14.9,
        "mean": 14.28,
        "spread_pct": 8.2,
        "values": [
         13.73,
         14.11,
         14.9,
         14.36
        ],
        "acceptance": 41.9,
        "mean_len": 2.25,
        "pred_n": 256,
        "prompt_tps": 104.0,
        "speedup": 0.949
       },
       "reasoning": {
        "n": 4,
        "min": 17.46,
        "median": 18.15,
        "max": 19.0,
        "mean": 18.19,
        "spread_pct": 8.5,
        "values": [
         17.46,
         17.84,
         19.0,
         18.47
        ],
        "acceptance": 62.3,
        "mean_len": 2.81,
        "pred_n": 256,
        "prompt_tps": 138.0,
        "speedup": 1.177
       }
      },
      "overall": {
       "n": 12,
       "min": 13.73,
       "median": 17.76,
       "max": 19.67,
       "mean": 17.0,
       "spread_pct": 33.4,
       "values": [
        17.68,
        19.67,
        18.25,
        18.55,
        13.73,
        14.11,
        14.9,
        14.36,
        17.46,
        17.84,
        19.0,
        18.47
       ],
       "acceptance": 53.8,
       "mean_len": 2.59
      },
      "speedup": 1.174
     }
    },
    "vulkan": {
     "baseline": {
      "vram_gib": 30.7,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 18.8,
        "median": 19.91,
        "max": 22.19,
        "mean": 20.2,
        "spread_pct": 17.1,
        "values": [
         22.19,
         18.8,
         19.18,
         20.63
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 112.9,
        "speedup": 1.0
       },
       "prosa": {
        "n": 4,
        "min": 17.75,
        "median": 23.05,
        "max": 23.36,
        "mean": 21.8,
        "spread_pct": 24.4,
        "values": [
         22.74,
         17.75,
         23.36,
         23.36
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 113.2,
        "speedup": 1.0
       },
       "reasoning": {
        "n": 4,
        "min": 17.66,
        "median": 20.97,
        "max": 22.65,
        "mean": 20.56,
        "spread_pct": 23.8,
        "values": [
         22.65,
         17.66,
         20.06,
         21.88
        ],
        "acceptance": null,
        "mean_len": null,
        "pred_n": 256,
        "prompt_tps": 140.9,
        "speedup": 1.0
       }
      },
      "overall": {
       "n": 12,
       "min": 17.66,
       "median": 21.26,
       "max": 23.36,
       "mean": 20.86,
       "spread_pct": 26.8,
       "values": [
        22.19,
        18.8,
        19.18,
        20.63,
        22.74,
        17.75,
        23.36,
        23.36,
        22.65,
        17.66,
        20.06,
        21.88
       ],
       "acceptance": null,
       "mean_len": null
      },
      "speedup": 1.0
     },
     "mtp1": {
      "vram_gib": 31.48,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 25.58,
        "median": 29.34,
        "max": 30.4,
        "mean": 28.66,
        "spread_pct": 16.4,
        "values": [
         28.43,
         30.4,
         30.26,
         25.58
        ],
        "acceptance": 81.2,
        "mean_len": 1.81,
        "pred_n": 256,
        "prompt_tps": 111.0,
        "speedup": 1.474
       },
       "prosa": {
        "n": 4,
        "min": 26.18,
        "median": 27.76,
        "max": 28.06,
        "mean": 27.44,
        "spread_pct": 6.8,
        "values": [
         26.18,
         28.06,
         27.73,
         27.79
        ],
        "acceptance": 64.9,
        "mean_len": 1.64,
        "pred_n": 256,
        "prompt_tps": 110.3,
        "speedup": 1.204
       },
       "reasoning": {
        "n": 4,
        "min": 24.78,
        "median": 25.82,
        "max": 30.97,
        "mean": 26.85,
        "spread_pct": 24.0,
        "values": [
         30.97,
         26.73,
         24.78,
         24.91
        ],
        "acceptance": 94.7,
        "mean_len": 1.94,
        "pred_n": 256,
        "prompt_tps": 135.1,
        "speedup": 1.231
       }
      },
      "overall": {
       "n": 12,
       "min": 24.78,
       "median": 27.76,
       "max": 30.97,
       "mean": 27.65,
       "spread_pct": 22.3,
       "values": [
        28.43,
        30.4,
        30.26,
        25.58,
        26.18,
        28.06,
        27.73,
        27.79,
        30.97,
        26.73,
        24.78,
        24.91
       ],
       "acceptance": 79.4,
       "mean_len": 1.79
      },
      "speedup": 1.306
     },
     "mtp2": {
      "vram_gib": 31.31,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 28.95,
        "median": 31.43,
        "max": 32.54,
        "mean": 31.09,
        "spread_pct": 11.4,
        "values": [
         31.48,
         28.95,
         31.38,
         32.54
        ],
        "acceptance": 67.6,
        "mean_len": 2.33,
        "pred_n": 256,
        "prompt_tps": 107.5,
        "speedup": 1.579
       },
       "prosa": {
        "n": 4,
        "min": 25.84,
        "median": 29.44,
        "max": 30.71,
        "mean": 28.86,
        "spread_pct": 16.5,
        "values": [
         28.95,
         30.71,
         29.93,
         25.84
        ],
        "acceptance": 60.2,
        "mean_len": 2.18,
        "pred_n": 256,
        "prompt_tps": 110.8,
        "speedup": 1.277
       },
       "reasoning": {
        "n": 4,
        "min": 31.95,
        "median": 34.44,
        "max": 37.44,
        "mean": 34.57,
        "spread_pct": 15.9,
        "values": [
         36.64,
         32.24,
         37.44,
         31.95
        ],
        "acceptance": 85.6,
        "mean_len": 2.67,
        "pred_n": 256,
        "prompt_tps": 135.3,
        "speedup": 1.642
       }
      },
      "overall": {
       "n": 12,
       "min": 25.84,
       "median": 31.43,
       "max": 37.44,
       "mean": 31.51,
       "spread_pct": 36.9,
       "values": [
        31.48,
        28.95,
        31.38,
        32.54,
        28.95,
        30.71,
        29.93,
        25.84,
        36.64,
        32.24,
        37.44,
        31.95
       ],
       "acceptance": 70.2,
       "mean_len": 2.38
      },
      "speedup": 1.478
     },
     "mtp3": {
      "vram_gib": 31.82,
      "status": "ok",
      "prompts": {
       "code": {
        "n": 4,
        "min": 26.22,
        "median": 28.62,
        "max": 30.4,
        "mean": 28.46,
        "spread_pct": 14.6,
        "values": [
         29.9,
         27.34,
         30.4,
         26.22
        ],
        "acceptance": 54.0,
        "mean_len": 2.59,
        "pred_n": 256,
        "prompt_tps": 95.3,
        "speedup": 1.437
       },
       "prosa": {
        "n": 4,
        "min": 25.12,
        "median": 26.4,
        "max": 27.78,
        "mean": 26.42,
        "spread_pct": 10.1,
        "values": [
         27.51,
         25.12,
         27.78,
         25.3
        ],
        "acceptance": 45.1,
        "mean_len": 2.33,
        "pred_n": 256,
        "prompt_tps": 96.2,
        "speedup": 1.145
       },
       "reasoning": {
        "n": 4,
        "min": 34.05,
        "median": 37.0,
        "max": 40.91,
        "mean": 37.24,
        "spread_pct": 18.5,
        "values": [
         40.91,
         36.13,
         34.05,
         37.86
        ],
        "acceptance": 86.4,
        "mean_len": 3.56,
        "pred_n": 256,
        "prompt_tps": 120.8,
        "speedup": 1.764
       }
      },
      "overall": {
       "n": 12,
       "min": 25.12,
       "median": 28.84,
       "max": 40.91,
       "mean": 30.71,
       "spread_pct": 54.8,
       "values": [
        29.9,
        27.34,
        30.4,
        26.22,
        27.51,
        25.12,
        27.78,
        25.3,
        40.91,
        36.13,
        34.05,
        37.86
       ],
       "acceptance": 58.8,
       "mean_len": 2.73
      },
      "speedup": 1.357
     }
    }
   }
  }
 ]
};
