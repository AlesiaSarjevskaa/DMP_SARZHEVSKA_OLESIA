import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// @ts-ignore
import './Vypocet.css';

interface SubnetRequirement {
  id: number;
  name: string;
  hosts: number;
  prefix: number;
  network: string;
  broadcast: string;
  firstHost: string;
  lastHost: string;
}

