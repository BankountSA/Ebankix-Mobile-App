import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';

const DEFAULT_ANIMATION_DURATION = 600;
const DEFAULT_AUTO_HIDE_DELAY = 2000;

const ICONS = {
  success: require('../../../assets/icon/ok.png'),
  error: require('../../../assets/icon/error.png'),
  info: require('../../../assets/icon/info.png')
};

const BACKGROUND_COLORS = {
  success: '#1f8503',
  error: '#f00a1d',
  info: '#0F52B9'
};

const getBackgroundColor = (type) => BACKGROUND_COLORS[type] || '#2b2b2b';

const ToastNotification = forwardRef(({ autoHideDuration = DEFAULT_AUTO_HIDE_DELAY, onHide }, ref) => {
  const [config, setConfig] = useState({
    text: undefined,
    type: 'info',
    animationDuration: DEFAULT_ANIMATION_DURATION
  });
  const [opacity] = useState(() => new Animated.Value(0));
  const [translateY] = useState(() => new Animated.Value(-60));
  const hideTimeout = useRef(null);
  const isVisibleRef = useRef(false);

  const clearScheduledHide = useCallback(() => {
    if (hideTimeout.current) {
      clearTimeout(hideTimeout.current);
      hideTimeout.current = null;
    }
  }, []);

  const hideToast = useCallback(
    (callback) => {
      const duration = config.animationDuration || DEFAULT_ANIMATION_DURATION;

      clearScheduledHide();

      if (!isVisibleRef.current) {
        if (callback) {
          callback();
        }
        return;
      }

      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: -60, duration, useNativeDriver: true })
      ]).start(() => {
        isVisibleRef.current = false;
        setConfig((prev) => ({ ...prev, text: undefined }));
        if (onHide) {
          onHide();
        }
        if (callback) {
          callback();
        }
      });
    },
    [clearScheduledHide, config.animationDuration, onHide, opacity, translateY]
  );

  const showToast = useCallback(
    (text, type = 'info', animationDuration = DEFAULT_ANIMATION_DURATION) => {
      if (!text) {
        return;
      }

      const duration =
        typeof animationDuration === 'number' && animationDuration > 0
          ? animationDuration
          : DEFAULT_ANIMATION_DURATION;

      clearScheduledHide();

      opacity.stopAnimation();
      translateY.stopAnimation();
      opacity.setValue(0);
      translateY.setValue(-60);

      setConfig({ text, type, animationDuration: duration });
      isVisibleRef.current = true;

      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration, useNativeDriver: true })
      ]).start(() => {
        if (autoHideDuration > 0) {
          hideTimeout.current = setTimeout(() => {
            hideToast();
          }, autoHideDuration);
        }
      });
    },
    [autoHideDuration, clearScheduledHide, hideToast, opacity, translateY]
  );

  useImperativeHandle(
    ref,
    () => ({
      show: showToast,
      hide: hideToast
    }),
    [hideToast, showToast]
  );

  useEffect(() => clearScheduledHide, [clearScheduledHide]);

  if (!config.text) {
    return null;
  }

  const iconSource = ICONS[config.type];
  const backgroundColor = getBackgroundColor(config.type);

  return (
    <Animated.View pointerEvents="none" style={[styles.container, { opacity }, { transform: [{ translateY }] }]}>
      <View style={[styles.toast, { backgroundColor }]}>
        {iconSource ? <Image source={iconSource} style={styles.icon} /> : null}
        <Text style={styles.text} numberOfLines={2}>
          {config.text}
        </Text>
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 24,
    zIndex: 100,
    elevation: 100
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    borderRadius: 28,
    paddingHorizontal: 18,
    paddingVertical: 12,
    maxWidth: '90%',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    alignContent:"center",
    shadowOffset: { width: 0, height: 4 }
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 12,
    resizeMode: 'contain'
  },
  text: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
    fontFamily: 'DMSans-Regular',
    flexShrink: 1, 
    textAlign: 'center',
   
  }
});

export default ToastNotification;
