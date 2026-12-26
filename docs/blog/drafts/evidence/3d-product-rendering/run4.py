setup('soft'); go('warmup',16,True)
go('A-high-key',256,True)
lowkey(); go('B-low-key',256,True)
go('B-low-key-cpu',256,True,dev='CPU')
