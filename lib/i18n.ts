import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Define translations
const resources = {
  en: {
    translation: {
      "Home": "Home",
      "Settings": "Settings",
      "DarkMode": "Dark Mode",
      "LightMode": "Light Mode",
      "Language": "Language",
      "System": "System",
      "Theme": "Theme",
      "NoCosmetics": "No cosmetics records",
      "ClickToAdd": "Click the button below to add",
      "SmartLight": "Smart Light",
      "AmbientLight": "Ambient Light",
      "Cosmetics": "Cosmetics",
      "AddCosmetic": "Add Cosmetic",
      "Category": "Category",
      "Name": "Name",
      "EnterName": "Enter name",
      "SelectShade": "Select Shade",
      "OrEnterShadeName": "Or enter shade name",
      "Shade": "Shade",
      "EnterShade": "Enter shade",
      "CustomColor": "Custom Color",
      "CameraPermissionError": "Cannot access camera, please check permissions",
      "Foundation": "Foundation",
      "Lipstick": "Lipstick",
      "Eyeshadow": "Eyeshadow",
      "Blush": "Blush",
      "Other": "Other",
      "AddEnvironment": "Add Environment",
      "EnvironmentName": "Environment Name",
      "EnterEnvironmentName": "Enter environment name",
      "Analyzing": "Analyzing...",
      "UploadImage": "Upload Image",
      "AnalysisResult": "Analysis Result",
      "ColorTemperature": "Color Temperature",
      "Brightness": "Brightness",
      "SelectCosmetic": "Select Cosmetic (Optional)",
      "SelectEnvironment": "Select Environment",
      "SmartLightDescription": "The algorithm analyzes environmental light parameters and cosmetic shades to calculate the optimal screen fill-light color temperature, restoring natural lighting effects.",
      "StartFullScreenLight": "Start Full Screen Light",
      "NoneAmbientOnly": "None (Ambient Light Only)",
      "PleaseSelect": "Please select...",
      "TakePhoto": "Take Photo",
      "StartCamera": "Start Camera",
      "SaveEnvironmentParams": "Save Environment Parameters",
      "CaptureAmbientLight": "Capture Ambient Light",
      "ClickToStartCamera": "Click button below to start camera",
      "ViewFullJSON": "View Full JSON",
      "EnvironmentNamePlaceholder": "e.g. Morning Bedroom Light",
      "ConfirmAdd": "Confirm Add",
      "AnalysisResultFields": {
         "ColorTemperature": "Color Temperature",
         "Brightness": "Brightness (est)",
         "ShadowDistribution": "Shadow Distribution",
         "DominantSpectrum": "Dominant Spectrum"
      }
    }
  },
  zh: {
    translation: {
      "Home": "首页",
      "Settings": "设置",
      "DarkMode": "深色模式",
      "LightMode": "浅色模式",
      "Language": "语言",
      "System": "跟随系统",
      "Theme": "主题",
      "NoCosmetics": "暂无化妆品记录",
      "ClickToAdd": "点击右下角按钮添加",
      "SmartLight": "智能补光",
      "AmbientLight": "环境光",
      "Cosmetics": "化妆品",
      "AddCosmetic": "添加化妆品",
      "Category": "分类",
      "Name": "名称",
      "EnterName": "请输入名称",
      "SelectShade": "选择色号",
      "OrEnterShadeName": "或手动输入色号名称",
      "Shade": "色号",
      "EnterShade": "请输入色号",
      "CustomColor": "自定义颜色",
      "CameraPermissionError": "无法访问摄像头，请检查权限",
      "Foundation": "粉底",
      "Lipstick": "口红",
      "Eyeshadow": "眼影",
      "Blush": "腮红",
      "Other": "其他",
      "AddEnvironment": "添加环境光",
      "EnvironmentName": "环境名称",
      "EnterEnvironmentName": "请输入环境名称",
      "Analyzing": "分析中...",
      "Capture": "拍摄",
      "UploadImage": "上传图片",
      "AnalysisResult": "分析结果",
      "ColorTemperature": "色温",
      "Brightness": "亮度",
      "StartSmartLight": "开始补光",
      "SelectCosmetic": "选择化妆品 (可选)",
      "SelectEnvironment": "选择环境",
      "SmartLightDescription": "算法将分析环境光参数与化妆品色号，计算出最佳屏幕补光色温，还原自然光效。",
      "StartFullScreenLight": "启动全屏补光",
      "NoneAmbientOnly": "无 (仅环境补光)",
      "PleaseSelect": "请选择...",
      "TakePhoto": "拍照",
      "StartCamera": "开启摄像头",
      "SaveEnvironmentParams": "保存环境参数",
      "CaptureAmbientLight": "采集环境光",
      "ClickToStartCamera": "点击下方按钮开启摄像头",
      "JSONReady": "JSON 已就绪",
      "ViewFullJSON": "查看完整 JSON",
      "EnvironmentNamePlaceholder": "例如：卧室清晨自然光",
      "ConfirmAdd": "确认添加",
      "AnalysisResultFields": {
         "ColorTemperature": "色温",
         "Brightness": "亮度 (est)",
         "ShadowDistribution": "阴影占比",
         "DominantSpectrum": "主导光谱"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
