import { useRef, useEffect, useCallback } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame, useThree} from "@react-three/fiber";
import { a } from '@react-spring/three'

import islandScene from '../assets/3d/island.glb'

const Island = ({ isRotating, setIsRotating, setCurrentStage, ...props}) => {
  const islandRef = useRef();


  const { gl, viewport } = useThree();  
  const { nodes, materials } = useGLTF(islandScene);

  const lastX = useRef(0);
  const isPointerDown = useRef(false);
  const wheelTimeout = useRef(null);
  const stageTimeout = useRef(null);
  const rotationSpeed = useRef(0);
  const dampingFactor = 0.95;

  const updateStage = useCallback((stage) => {
    if (stageTimeout.current) {
      clearTimeout(stageTimeout.current);
      stageTimeout.current = null;
    }

    if (stage === null) {
      stageTimeout.current = window.setTimeout(() => {
        setCurrentStage(null);
      }, 1600);
      return;
    }

    setCurrentStage(stage);
  }, [setCurrentStage]);

  const handlePointerDown = useCallback((e) => {
    e.stopPropagation();
    e.preventDefault();
    isPointerDown.current = true;

    const clientX = e.touches ?  e.touches[0].clientX : e.clientX;

    lastX.current = clientX;
  }, []);

  const handlePointerUp = useCallback((e) => {
    e.stopPropagation();
    e.preventDefault();
    isPointerDown.current = false;
    setIsRotating(false);
  }, [setIsRotating]);

  const handlePointerMove = useCallback((e) => {
    e.stopPropagation();
    e.preventDefault();   
    
    if(isPointerDown.current) {
      const clientX = e.touches ?  e.touches[0].clientX : e.clientX;

      const delta = (clientX - lastX.current) /viewport.width;

      if (!delta) return;

      if(!isRotating) setIsRotating(true);
      islandRef.current.rotation.y += delta * 0.01 * Math.PI;    
      lastX.current = clientX;
      rotationSpeed.current = delta * 0.01 * Math.PI;
    }
  }, [isRotating, setIsRotating, viewport.width]);

  const handleWheel = useCallback((e) => {
    e.stopPropagation();
    e.preventDefault();

    const delta = -e.deltaY / viewport.height;

    if (!delta) return;

    if (wheelTimeout.current) {
      clearTimeout(wheelTimeout.current);
    }

    setIsRotating(true);
    islandRef.current.rotation.y += delta * 0.003 * Math.PI;
    rotationSpeed.current = delta * 0.0008 * Math.PI;

    wheelTimeout.current = window.setTimeout(() => {
      setIsRotating(false);
    }, 140);
  }, [setIsRotating, viewport.height]);

  const handleKeyDown = useCallback((e) => {
    if(e.key === 'ArrowLeft'){
      if(!isRotating) setIsRotating(true);
      islandRef.current.rotation.y += 0.01 * Math.PI;
    } else if(e.key === 'ArrowRight') {
      if(!isRotating) setIsRotating(true);
      islandRef.current.rotation.y -= 0.01 * Math.PI;
    }
  }, [isRotating, setIsRotating]);
  
  const handleKeyUp = useCallback((e) => {
    if(e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      setIsRotating(false);
    }
  }, [setIsRotating]);

  useFrame(() => {
  if (!isRotating) {
    rotationSpeed.current *= dampingFactor;

    if (Math.abs(rotationSpeed.current) < 0.001) {
      rotationSpeed.current = 0;
    }

    islandRef.current.rotation.y += rotationSpeed.current;
  } else {
    const rotation = islandRef.current.rotation.y;

    const normalizedRotation =
      ((rotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

    switch (true) {
      case normalizedRotation >= 5.45 && normalizedRotation <= 5.85:
        updateStage(4);
        break;
      case normalizedRotation >= 0.85 && normalizedRotation <= 1.3:
        updateStage(3);
        break;
      case normalizedRotation >= 2.4 && normalizedRotation <= 2.6:
        updateStage(2);
        break;
      case normalizedRotation >= 4.25 && normalizedRotation <= 4.75:
        updateStage(1);
        break;
      default:
        updateStage(null);
    }
  }
});

  useEffect(() => {

    const canvas = gl.domElement;
    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointerleave', handlePointerUp);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('wheel', handleWheel, { passive: false });
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointerleave', handlePointerUp);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('wheel', handleWheel);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);

      if (wheelTimeout.current) {
        clearTimeout(wheelTimeout.current);
      }

      if (stageTimeout.current) {
        clearTimeout(stageTimeout.current);
      }
    }
  }, [gl, handleKeyDown, handleKeyUp, handlePointerDown, handlePointerMove, handlePointerUp, handleWheel]);

  


  return (
    <a.group ref={islandRef} {...props}>
      <mesh      
        
        geometry={nodes.polySurface944_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh       
        
        geometry={nodes.polySurface945_tree1_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh        
        
        geometry={nodes.polySurface946_tree2_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh        
        
        geometry={nodes.polySurface947_tree1_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh        
        
        geometry={nodes.polySurface948_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh        
        
        geometry={nodes.polySurface949_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh        
        
        geometry={nodes.pCube11_rocks1_0.geometry}
        material={materials.PaletteMaterial001}
      />
    </a.group>
  )
}



export default Island;
