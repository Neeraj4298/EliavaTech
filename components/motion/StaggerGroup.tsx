"use client";

import * as React from "react";

export interface StaggerGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  once?: boolean;
  amount?: number;
}

export function StaggerGroup({
  children,
  className,
  stagger: _stagger,
  delayChildren: _delayChildren,
  once: _once,
  amount: _amount,
  ...rest
}: StaggerGroupProps) {
  void _stagger;
  void _delayChildren;
  void _once;
  void _amount;
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  );
}

export interface StaggerItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}

export function StaggerItem({
  children,
  className,
  yOffset: _yOffset,
  ...rest
}: StaggerItemProps) {
  void _yOffset;
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  );
}

export default StaggerGroup;

