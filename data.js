var APP_DATA = {
  "scenes": [
    {
      "id": "0-pano_1---panorama",
      "name": "pano_1 - Panorama",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.07656535000886855,
        "pitch": -0.027576580865028788,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.035875609894597815,
          "pitch": 0.06183424901261603,
          "rotation": 0,
          "target": "1-pano_2---panorama"
        },
        {
          "yaw": -0.8915661337780225,
          "pitch": 0.06432961944219429,
          "rotation": 0,
          "target": "2-pano_3---panorama"
        },
        {
          "yaw": 1.111083443779501,
          "pitch": 0.08052437183438066,
          "rotation": 0,
          "target": "3-pano_4---panorama"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-pano_2---panorama",
      "name": "pano_2 - Panorama",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.8408159176720602,
          "pitch": 0.12612107572226883,
          "rotation": 0,
          "target": "2-pano_3---panorama"
        },
        {
          "yaw": -3.0857724890135216,
          "pitch": 0.1296843888968784,
          "rotation": 0,
          "target": "0-pano_1---panorama"
        },
        {
          "yaw": 2.439556188288904,
          "pitch": 0.1042442117304212,
          "rotation": 0,
          "target": "3-pano_4---panorama"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-pano_3---panorama",
      "name": "pano_3 - Panorama",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.0701845418268192,
          "pitch": 0.02264624361362877,
          "rotation": 0,
          "target": "3-pano_4---panorama"
        },
        {
          "yaw": -0.03427760754577491,
          "pitch": -0.03569764737806835,
          "rotation": 0,
          "target": "1-pano_2---panorama"
        },
        {
          "yaw": 1.29770902500751,
          "pitch": 0.1310250273843181,
          "rotation": 0,
          "target": "0-pano_1---panorama"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-pano_4---panorama",
      "name": "pano_4 - Panorama",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.6633034903774266,
          "pitch": 0.1246460072925899,
          "rotation": 0,
          "target": "0-pano_1---panorama"
        },
        {
          "yaw": -0.37725579177348223,
          "pitch": 0.05845576944866693,
          "rotation": 0,
          "target": "2-pano_3---panorama"
        },
        {
          "yaw": -0.02650487963338044,
          "pitch": 0.06175844957097709,
          "rotation": 0,
          "target": "1-pano_2---panorama"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "360 uu",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
