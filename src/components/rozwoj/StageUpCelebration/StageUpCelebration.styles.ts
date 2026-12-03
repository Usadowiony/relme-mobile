import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';
import { cherryHeight } from '../Cherry';

export const PLANT_WIDTH = 150;
export const RAYS_SIZE = 300;
const SCENE_HEIGHT = 250;
const SHELF_HEIGHT = 16;

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    backgroundColor: colors.pathBackdrop,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: colors.celebrateBorder,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  scene: {
    height: SCENE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: colors.rozwojWall,
    overflow: 'hidden',
  },
  rays: {
    position: 'absolute',
    top: (SCENE_HEIGHT - SHELF_HEIGHT - RAYS_SIZE) / 2 - 10,
    alignSelf: 'center',
  },
  plantBox: {
    width: PLANT_WIDTH,
    height: cherryHeight(PLANT_WIDTH),
    marginBottom: SHELF_HEIGHT - 6,
  },
  plantLayer: {
    ...StyleSheet.absoluteFill,
  },
  shelf: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: SHELF_HEIGHT,
    backgroundColor: colors.rozwojShelfTop,
    borderBottomWidth: 4,
    borderBottomColor: colors.rozwojShelfEdge,
  },
  body: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: 24,
    gap: 6,
  },
  kicker: {
    fontFamily: fonts.outfit.bold,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 2.4,
    textTransform: 'uppercase',
    color: colors.stageCurrent,
  },
  title: {
    textAlign: 'center',
    fontFamily: fonts.outfit.extrabold,
    fontSize: 30,
    lineHeight: 36,
    color: colors.pathInk,
  },
  text: {
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 23,
    color: colors.tabInactive,
    marginBottom: 14,
  },
  button: {
    minWidth: 160,
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 36,
    borderRadius: 18,
    backgroundColor: colors.celebrateButton,
    boxShadow: `0px 5px 0px 0px ${colors.celebrateButtonEdge}`,
  },
  buttonPressed: {
    transform: [{ translateY: 4 }],
    boxShadow: `0px 1px 0px 0px ${colors.celebrateButtonEdge}`,
  },
  buttonText: {
    fontFamily: fonts.outfit.bold,
    fontSize: 18,
    lineHeight: 22,
    color: colors.white,
  },
});
